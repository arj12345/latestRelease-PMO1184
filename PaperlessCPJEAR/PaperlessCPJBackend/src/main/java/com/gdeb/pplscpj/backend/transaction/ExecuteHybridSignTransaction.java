package com.gdeb.pplscpj.backend.transaction;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.*;
import com.gdeb.pplscpj.backend.routings.Routings;
import com.gdeb.pplscpj.db.model.*;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.PaperlessUtils;
import com.gdeb.pplscpj.util.UserAuthException;
import com.google.gson.JsonElement;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.LockModeType;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Date;
import java.util.List;

public class ExecuteHybridSignTransaction extends Transaction {

    private byte[] content;
    private String output;
    private static final String FLEXHOSE_BUILD = "FLEXHOSE";
    private static final String FLEXHOSE_INSTALL = "FLEXHOSEI";

    public ExecuteHybridSignTransaction(EntityManager em, SessionContext sc, byte[] content) {
        super(em, sc);
        this.content = content;
    }

    @Override
    public void execute() {
        SignWithOqesRequestJson signRecord = null;

        try {
            signRecord = gson.fromJson(toJson(content), SignWithOqesRequestJson.class);
        } catch (Throwable e) {
            e.printStackTrace();
        }
        if (signRecord == null) {
            throw new BadRequestException("Form provided was improperly formatted.");
        }

        System.out.println(signRecord.toString());

        List<AdminUpdateRecordJson> adminUpdateAllPrevsAndKicks = signRecord.getAdminUpdatePrevsList();

        adminUpdateAllPrevsAndKicks.forEach(record -> {
            System.out.println("Corrective Sign Record: " + record);
        });

        String processType = signRecord.getProcessType();
        String jointNumber = signRecord.getJointNumber();
        String hull = signRecord.getHull();
        String condition = signRecord.getCondition();
        RoutingSignatureJson routingSignature = signRecord.getRoutingSignatureRecord();
        List<SignatureOQESJson> oqeCollections = signRecord.getOqeCollections();
        List<AttachmentJson> oqeAttachments = signRecord.getAttachmentOQEs();
        String signType = routingSignature.getSignType();
        String signDetails = signRecord.getSignDetails();
        String foremanCode = signRecord.getForemanCode();
        String leadTrade = signRecord.getLeadTrade();
        String workOrder = signRecord.getWorkOrder();
        String deptNumber = signRecord.getDeptNumber();
        String stopLightStatus = signRecord.getStopLightStatus();
        boolean exclusionInspection = signRecord.isExclusionInspection();
        String lastModified = signRecord.getLastModified();

        BigDecimal changeNumber;
        String nextRouting = "";

        JsonElement routingSignatureElement = Chason.convert(routingSignature);
        RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);

        String routingType = routingSignatureJpa.getRoutingType();

        boolean isXrefUpToDate = PaperlessUtils.isXrefUpToDate(em, routingSignatureJpa.getXrefId(), lastModified);

        if (!isXrefUpToDate) {
            throw new OutOfSyncException("This xref is not in sync with the database, please refresh your page");
        }

        // handles SuperUser check and other authorization table checks on roles
        checkAccessPermissions(routingType, signType, signDetails, processType);

        routingSignatureJpa.setDateTime(new Timestamp(new Date().getTime()));

        /*
         * We know the routing signatures table sequence is
         * pplscpj.routing_signatures_id. Do a select on this SEQUENCE to get a unique
         * nextVal and set this to Signatures and the two OQE child tables.
         */
        long signatureId = routingSignatureJpa.getNextValue(em);

        System.out.println("Unique Signature ID (From Dual) : " + signatureId);

        routingSignatureJpa.setId(signatureId);

        nextRouting = getNextRouting(routingType, processType, signType, condition);

        System.out.println(processType);

        //PMO-798 FLEXHOSE - NONWELD is the first hybrid sign, create a new OverallData, OverallSeqData,
        // and new ROUTINGS using NOWLDINSP as the next routing.  This mimics Print CPJ call for initializing
        // CPJ Paperless Routings.  Should only be done on very first hybrid sign.
        if ((processType.equals(FLEXHOSE_BUILD) || processType.equals(FLEXHOSE_INSTALL)) && routingType.equals("NONWELD") && stopLightStatus.equals("FLEXHOSE_INIT")) {
            insertHybridOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(),
                    processType, jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()), routingType);

            insertHybridOverallSeqDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(),
                    processType, jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()));

            //Generate the Routings Summary Records
            Routings routings = new Routings(this.em, processType, hull, routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
                    null, null, "", nextRouting);
            routings.init();
        }

        // If this is a corrective sign get the Pending Kick Record and the change
        // number from this record.
        if (signRecord.isCorrectiveSign()) {
            changeNumber = getChangeNumberFromPendingKick(routingSignatureJpa);
            routingSignatureJpa.setChangeNumber(changeNumber);
        } else {
            changeNumber = BigDecimal.valueOf(determineChangeNumberForSignature(routingSignatureJpa.getXrefId()));
            routingSignatureJpa.setChangeNumber(changeNumber);
        }

//        List<String> requiredRoutingStrings = getRequiredRoutings(processType, routingType);

        em.persist(routingSignatureJpa);

        // The children table foreign key constraints to signatures table might not
        // recognized unless we explicitly call flush to insert the record into table.
        // This does not mean that the transaction will commit so if anything fails
        // within the transaction everything will still gracefully roll back.
        em.flush();

        updateOQERecords(signatureId, oqeCollections);

        updateAttachmentRecords(signatureId, oqeAttachments);

        //Queries the State Transition Table for the next routing.  This is required for sign to go through.
        nextRouting = getNextRouting(routingType, processType, signType, condition);
        System.out.println("Current Routing: " + routingType);
        System.out.println("Next Routing: " + nextRouting);
        System.out.println("FLEXHOSE STATUS (STOPLIGHT): " + stopLightStatus);

        // If this is a corrective sign
        if (signRecord.isCorrectiveSign()) {

            getNextRoutingFromCorrectiveSign(adminUpdateAllPrevsAndKicks, routingSignatureJpa, processType, jointNumber,
                    hull, routingSignatureJpa.getXrefId());
        }
        // If this is a regular sign
        else if ((processType.equals(FLEXHOSE_BUILD) || processType.equals(FLEXHOSE_INSTALL))  && stopLightStatus.equals("FLEXHOSE_UPDATE")) {

            insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
                    routingSignatureJpa.getUsername(), processType, routingType, jointNumber, hull, nextRouting,
                    routingSignatureJpa.getDateTime());

            insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
                    routingSignatureJpa.getUsername(), processType, jointNumber, hull, nextRouting,
                    routingSignatureJpa.getDateTime(), routingSignatureJpa.getRoutingType(), signType);

            updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType,
                    routingType, nextRouting, routingSignatureJpa.getSignType());
        }

        // If this sign is a Flexhose/Hybrid regular kick sign then a query is needed to get all the
        // existing signatures or prevs for the routing that is being kicked
        // This should match with the NextRouting on a kick. e.g. PRE-TACK INSP kick
        // will go to nextRouting FIT. valid FIT signs or prevs will then marked and
        // updated
        if (signType.equals("K")) {
            setSignaturesToKick(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), nextRouting);
        }

        em.flush();
        em.getEntityManagerFactory().getCache().evictAll();

        output = nextRouting;
    }

    private void setSignaturesToKick(String xref, String sequence, String routingToBeKicked) {

        Query q = em.createQuery(
                "select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and (a.kicked = null) order by  a.id desc");

        q.setParameter("arg1", xref);
        q.setParameter("arg2", sequence);
        q.setParameter("arg3", routingToBeKicked);

        List<RoutingSignature> signaturesToBeKicked = q.getResultList();

        for (RoutingSignature signature : signaturesToBeKicked) {
            signature.setKicked("K");
            signature.setModifiedTime(new Timestamp(new Date().getTime()));
            em.merge(signature);
        }

    }

    private void checkAccessPermissions(String routingType, String signType, String signDetails, String processType) {
        boolean isSuperUser = checkForSuperUser(processType);

        if (isSuperUser == false) {
            // query authorization table and get list of appropriate user roles

            Query authQuery = em.createQuery(
                    "Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.signDetails = :arg3 and a.id.processType = :arg4");

            authQuery.setParameter("arg1", routingType);
            authQuery.setParameter("arg2", signType);
            authQuery.setParameter("arg3", signDetails);
            authQuery.setParameter("arg4", processType);

            List<String> resultList = authQuery.getResultList();

            String[] userRoles = new String[0];
            String roles = "";

            if (resultList.size() > 0) {
                roles = resultList.get(0);
                if (roles != null) {
                    userRoles = roles.split(",");
                }
            }

            boolean doesUserHavePermission = false;
            for (String role : userRoles) {
                if (sc.isCallerInRole(role.trim())) {
                    doesUserHavePermission = true;
                    System.out.println("User has permission to sign with role " + role);
                    break;
                }
            }

            // checking for userID
            if (doesUserHavePermission == false) {
                for (String role : userRoles) {
                    if (sc.getCallerPrincipal().getName() != null
                            && sc.getCallerPrincipal().getName().equals(role.trim())) {
                        doesUserHavePermission = true;
                        break;
                    }
                }
            }

            if (doesUserHavePermission == false) {
                throw new UserAuthException(
                        "User does not have permissions to sign off for the routing type: " + routingType);
            }
        }
    }

    private void updateOQERecords(long signatureId, List<SignatureOQESJson> oqeCollections) {
        for (SignatureOQESJson co : oqeCollections) {
            JsonElement element = Chason.convert(co);
            SignatureOQES soj = Chason.convert(em, SignatureOQES.class, element);

            soj.getId().setSignatureId(signatureId);
            em.persist(soj);
        }
    }

    private void updateAttachmentRecords(long signatureId, List<AttachmentJson> oqeAttachments) {
        int attachmentCount = 0;
        for (AttachmentJson attachment : oqeAttachments) {

            JsonElement element = Chason.convert(attachment);
            Attachment a = Chason.convert(em, Attachment.class, element);

            // manage attachment_id here
            Query idQuery = em.createQuery(
                    "Select a from Attachment a where a.id.xrefId = :arg1 order by a.id.attachmentId desc");
            idQuery.setLockMode(LockModeType.PESSIMISTIC_WRITE); // This is JPQL's way of doing a SELECT FOR UPDATE
            // statement
            idQuery.setParameter("arg1", a.getId().getXrefId());

            List<Attachment> idResultList = idQuery.getResultList();

            long attachmentCounter = 1;

            if (idResultList.size() > 0) {
                attachmentCounter = idResultList.get(0).getId().getAttachmentId();
                attachmentCounter++;
            }

            // Check for AUE CORRECTIVE or DEACTIVATED records
            if (attachment.getStatus().equals("KICKED")) {
                deactivateAttachmentRecord(a);
            } else if (!attachment.getStatus().equals("CORRECTIVE")) {
                byte[] decodedAttachment2Bytes = Base64.getDecoder().decode(attachment.getAttachmentBlob());
                a.setAttachment(decodedAttachment2Bytes);
                a.setCreatedTime(new Timestamp(new Date().getTime()));
                a.getId().setAttachmentId(attachmentCounter);
                em.persist(a);
            }

            // Only add Attachment records to Signatures OQES that have not been
            // deactivated.
            // This will include Corrective Attachment Records where we need to keep
            // original attachment ID
            if (!attachment.getStatus().equals("KICKED")) {
                attachmentCount++;

                long oqeAttachmentID = attachmentCounter;

                if (attachment.getStatus().equals("CORRECTIVE")) {
                    oqeAttachmentID = attachment.getId().getAttachmentId();

                    System.out.println(attachment.getAttachmentFilename());
                    System.out.println(oqeAttachmentID);
                }

                // Now create a signauture oqe record to match attachment record
                SignatureOQES attachmentSignOQE = Chason.convert(em, SignatureOQES.class, element);

                attachmentSignOQE.getId().setSignatureId(signatureId);
                attachmentSignOQE.getId().setXrefId(a.getId().getXrefId());
                attachmentSignOQE.getId().setXrefSeq(a.getXrefSeq());
                attachmentSignOQE.getId().setCounter1(attachmentCount);
//				attachmentSignOQE.getId().setCounter2(attachmentCount);
                attachmentSignOQE.setCollectionName("ATTACHMENT_COLLECTION");
                attachmentSignOQE.setDisplayName(a.getAttachmentTitle());
                attachmentSignOQE.setName(a.getAttachmentFilename());
                attachmentSignOQE.getId().setAttachmentId(oqeAttachmentID);
                attachmentSignOQE.setOqeType("ATTACHMENT_COLLECTION");
                attachmentSignOQE.setValue(String.valueOf(oqeAttachmentID));

                em.persist(attachmentSignOQE);
            }
        }
    }

    private void deactivateAttachmentRecord(Attachment attachment) {

        Query attachmentsQuery = em.createQuery("select a from Attachment a where a.id.attachmentId = :arg1");

        attachmentsQuery.setParameter("arg1", attachment.getId().getAttachmentId());

        List<Attachment> attachmentsList = attachmentsQuery.getResultList();

        if (attachmentsList != null && !attachmentsList.isEmpty()) {

            for (Attachment a : attachmentsList) {

                a.setStatus("KICKED");
                a.setModifiedComment("AUE Kicked");
                em.merge(a);
            }
        }
    }

    private boolean checkForSuperUser(String processType) {
        boolean isSuperUser = false;

        // query authorization table and get list of appropriate user roles

        Query authQuery = em.createQuery(
                "Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.processType = :arg3");

        authQuery.setParameter("arg1", "SUPERUSER");
        authQuery.setParameter("arg2", "SUPERUSER");
        authQuery.setParameter("arg3", processType);

        List<String> resultList = authQuery.getResultList();

        String[] userRoles = new String[0];
        String roles = "";

        if (resultList.size() > 0) {
            roles = resultList.get(0);
            if (roles != null) {
                userRoles = roles.split(",");
            }
        }

        // checking for super user role
        for (String role : userRoles) {
            if (sc.isCallerInRole(role.trim())) {
                isSuperUser = true;
                break;
            }
        }

        // checking for userID
        if (isSuperUser == false) {
            for (String role : userRoles) {
                if (sc.getCallerPrincipal().getName() != null
                        && sc.getCallerPrincipal().getName().equals(role.trim())) {
                    isSuperUser = true;
                    break;
                }
            }
        }

        return isSuperUser;
    }

    private void insertHybridOverallDataTable(String xref, String sequence, String username, String processType,
                                              String jointNumber, String hull, String nextRouting, Timestamp dateTime, String routingType) {

        OverallData odRecord = new OverallData();

        // Set the XREF to be the input paramerter from service
        odRecord.setXrefId(xref);
        odRecord.setCurrentXrefSeq(sequence);
        //odRecord.setStatus("O");
        odRecord.setJointNo(jointNumber);
        odRecord.setHull(hull);
        odRecord.setProcessType(processType);
        odRecord.setLastModifiedUser(username);

        // If we get COMPLETE back from the state transition table, that means we have
        // signed off on the final route step for this process type, in that case
        // we want to set the routing to stay at the final route step for this process type, but have the status set to
        // signed
        if (determineIfXrefComplete(nextRouting)) {
        	odRecord.setStatus("S");
        	odRecord.setCurrentRouting(routingType);
        }
        // If we do not get COMPLETE back from the state transition table, then we are
        // moving on to our next routing step
        // in that case we will set the current routing to the one we will be
        // transitioning to, and set the status to open
        else {
        	odRecord.setStatus("O");
            // If we were able to obtain a valid record back from State Transition Table
            // then set it, else we will
            // leave it to the json body/payload to assign the current routing.
            if (!nextRouting.isEmpty()) {
                odRecord.setCurrentRouting(nextRouting);
            }
        }
        
        // Comments table has a timestamp field that always needs to be set to now time
        // right before persisting to DB.
        // Handle this within the java webservice.
        odRecord.setLastModified(new Timestamp(new Date().getTime()));

        em.persist(odRecord);
    }

    private void insertHybridOverallSeqDataTable(String xref, String sequence, String username, String processType,
                                                 String jointNumber, String hull, String nextRouting, Timestamp dateTime) {
        Query queryForXref = em
                .createQuery("select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

        queryForXref.setParameter("arg1", xref);
        queryForXref.setParameter("arg2", sequence);

        List<OverallXrefSeqData> overallDataList = queryForXref.getResultList();

        OverallXrefSeqData overallSeqDataJpa = new OverallXrefSeqData();

        OverallXrefSeqDataPK overallSeqDataPK = new OverallXrefSeqDataPK();

        overallSeqDataPK.setXrefId(xref);
        overallSeqDataPK.setXrefSeq(sequence);

        overallSeqDataJpa.setId(overallSeqDataPK);
        overallSeqDataJpa.setCreatedTime(dateTime);// for intialize joint
        overallSeqDataJpa.setCurrentRouting(nextRouting);
        overallSeqDataJpa.setDeficiencyCode(null);
        overallSeqDataJpa.setDeficiencyDescription(null);
        overallSeqDataJpa.setEventType("INIT");
        overallSeqDataJpa.setHull(hull);
        overallSeqDataJpa.setIssuedTime(dateTime);// for intialize joint
        overallSeqDataJpa.setJointNo(jointNumber);
        overallSeqDataJpa.setLastModifiedUser(username);
        overallSeqDataJpa.setModifiedTime(dateTime);
        overallSeqDataJpa.setOtherDescription(null);
        overallSeqDataJpa.setProcessCode(null);
        overallSeqDataJpa.setProcessDescription(null);
        overallSeqDataJpa.setProcessType(processType);
        overallSeqDataJpa.setStatus("O");

        // if the xref already exists in the table, we need to update the record
        if (overallDataList.size() > 0) {
            em.merge(overallSeqDataJpa);
        }
        // if the xref does not yet exist, we need to insert it into the table
        else {
            em.persist(overallSeqDataJpa);
        }
    }


    private void insertOrUpdateOverallSeqDataTable(String xref, String sequence, String username, String processType,
                                                   String jointNumber, String hull, String nextRouting, Timestamp dateTime, String routingType, String signType) {
        Query queryForXref = em
                .createQuery("select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

        queryForXref.setParameter("arg1", xref);
        queryForXref.setParameter("arg2", sequence);

        List<OverallXrefSeqData> overallDataList = queryForXref.getResultList();

        OverallXrefSeqData existingRecord = null;

        OverallXrefSeqData overallSeqDataJpa = new OverallXrefSeqData();

        OverallXrefSeqDataPK overallSeqDataPK = new OverallXrefSeqDataPK();

        // If we get COMPLETE back from the state transition table, that means we have
        // signed off on FINAL NDT, in that case
        // we want to set the routing to stay at FINAL NDT, but have the status set to
        // signed
        if (determineIfXrefComplete(nextRouting)) {
            overallSeqDataJpa.setStatus("S");
            overallSeqDataJpa.setCurrentRouting(routingType);
        } else {
            overallSeqDataJpa.setStatus("O");
            overallSeqDataJpa.setCurrentRouting(nextRouting);
        }
        overallSeqDataPK.setXrefId(xref);
        overallSeqDataPK.setXrefSeq(sequence);
        overallSeqDataJpa.setId(overallSeqDataPK);
        overallSeqDataJpa.setDeficiencyCode(null);
        overallSeqDataJpa.setDeficiencyDescription(null);
        overallSeqDataJpa.setEventType(signType);
        overallSeqDataJpa.setHull(hull);
        overallSeqDataJpa.setJointNo(jointNumber);
        overallSeqDataJpa.setLastModifiedUser(username);
        overallSeqDataJpa.setModifiedTime(dateTime);
        overallSeqDataJpa.setOtherDescription(null);
        overallSeqDataJpa.setProcessCode(null);
        overallSeqDataJpa.setProcessDescription(null);
        overallSeqDataJpa.setProcessType(processType);


        // if the xref already exists in the table, we need to update the record
        if (overallDataList.size() > 0) {
            existingRecord = overallDataList.get(0);

            if (existingRecord != null) {
                overallSeqDataJpa.setCreatedTime(existingRecord.getCreatedTime()); // getting these values off the
                // existing record so that when we
                // merge the records they are not
                // set to null
                overallSeqDataJpa.setIssuedTime(existingRecord.getIssuedTime());
            }

            em.merge(overallSeqDataJpa);
        }
        // if the xref does not yet exist, we need to insert it into the table
        else {
            em.persist(overallSeqDataJpa);
        }
    }

    private void getNextRoutingFromCorrectiveSign(List<AdminUpdateRecordJson> adminUpdateAllPrevsAndKicks,
                                                  RoutingSignature routingSignatureJpa, String processType, String jointNumber, String hull, String xrefId) {
        String nextRouting = "";
        for (AdminUpdateRecordJson record : adminUpdateAllPrevsAndKicks) {
            if (record.getSignType().equals("K")) {
                nextRouting = record.getRoutingType();
                break;
            }
        }

        // if next routing is not empty transition to the pending kick routing
        if (!nextRouting.equals("")) {
            // clearRoutingPendingFlag(routingSignatureJpa.getXrefId(),
            // record.getRoutingType(), changeNumber);

            insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
                    routingSignatureJpa.getUsername(), processType, routingSignatureJpa.getRoutingType(), jointNumber,
                    hull, nextRouting, routingSignatureJpa.getDateTime());

            insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
                    routingSignatureJpa.getUsername(), processType, jointNumber, hull, nextRouting,
                    routingSignatureJpa.getDateTime(), routingSignatureJpa.getRoutingType(), "S"); // pretty sure S is the only possibility here, need to
            // double check

            updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType,
                    routingSignatureJpa.getRoutingType(), nextRouting, "S");
        }
        // else we did not find a next routing, that means there were no more pending
        // kicks, we need to grab the last_routing_editorial from the overall data table
        else {
            Query queryForEditorialLastRouting = em.createQuery("select a from OverallData a where a.xrefId = :arg1");

            queryForEditorialLastRouting.setParameter("arg1", xrefId);

            List<OverallData> overallDataList = queryForEditorialLastRouting.getResultList();

            System.out.println("OVERALL DATA SIZE " + overallDataList.size());
            System.out.println("Xref " + xrefId);

            OverallData record = null;

            if (overallDataList != null && overallDataList.size() > 0) {

                record = overallDataList.get(0);
                if (record.getEditorialLastRouting() != null && !record.getEditorialLastRouting().isEmpty()) {
                    nextRouting = record.getEditorialLastRouting();
                }

                record.setEditorialLastRouting(null);
                em.merge(record);
            }

            System.out.println("RETRIEVED NEXT ROUTING FROM TABLE VALUE IS: " + nextRouting);

            insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
                    routingSignatureJpa.getUsername(), processType, routingSignatureJpa.getRoutingType(), jointNumber,
                    hull, nextRouting, routingSignatureJpa.getDateTime());

            insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
                    routingSignatureJpa.getUsername(), processType, jointNumber, hull, nextRouting,
                    routingSignatureJpa.getDateTime(), routingSignatureJpa.getRoutingType(), "S"); // pretty sure S is the only possibility here, need to
            // double check

            updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType,
                    routingSignatureJpa.getRoutingType(), nextRouting, "S");
        }

    }

    private String verifyBadgesAndSignCount(String xrefId, String xrefSeq, String routingType) {

        Query roAssignQuery = em.createQuery(
                "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'ROASSIGN' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc");

        roAssignQuery.setParameter("arg1", xrefId);
        roAssignQuery.setParameter("arg2", xrefSeq);

        List<RoutingSignature> roAssignSigs = roAssignQuery.getResultList();

        List<String> badges = new ArrayList<>();

        // for each signature record, we need to query the oqe table to get its
        // corresponding BADGE_NUMBER1, BADGE_NUMBER2, and BADGE_NUMBER3 oqes
        for (RoutingSignature result : roAssignSigs) {
            long signatureId = result.getId();
            Query oqeQuery = em.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
            oqeQuery.setParameter("arg1", signatureId);
            List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

            for (SignatureOQES oqe : resultListOqe) {
                if (oqe.getName() != null && oqe.getName().trim().equals("BADGE_NUMBER1")) {
                    if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {

                        badges.add(oqe.getValue());
                    }
                } else if (oqe.getName() != null && oqe.getName().trim().equals("BADGE_NUMBER2")) {
                    if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {

                        badges.add(oqe.getValue());
                    }
                } else if (oqe.getName() != null && oqe.getName().trim().equals("BADGE_NUMBER3")) {
                    if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {

                        badges.add(oqe.getValue());
                    }
                }
            }
        }

        int roAssignBadgesSize = badges.size();

        System.out.println("SIZE OF THE BADGE ARRAY IS " + roAssignBadgesSize);

        List<String> badgesToRemove = new ArrayList<>();
        // List<String> filteredDownBadges = new ArrayList<>();

        // get the existing signs for our current routing type to see how many more we
        // need
        Query existingSignsQuery = em.createQuery(
                "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc");

        existingSignsQuery.setParameter("arg1", xrefId);
        existingSignsQuery.setParameter("arg2", xrefSeq);
        existingSignsQuery.setParameter("arg3", routingType);

        List<RoutingSignature> resultList = existingSignsQuery.getResultList();
        System.out.println("Existing signs list size is: " + resultList.size());
        boolean foundMatch = false;

        int existingSignsSize = resultList.size();

        int remainingSigns = (roAssignBadgesSize - existingSignsSize);

        String remainingSignsString = Integer.toString(remainingSigns);

        return remainingSignsString;
    }

    private String getWeldCount(long id) {
        String weldCount = "";

        Query oqeQuery = em.createQuery(
                "SELECT a from SignatureOQES a where  a.id.signatureId = :arg1 and a.id.name = 'WELDER_COUNT'");

        oqeQuery.setParameter("arg1", id);

        List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

        for (SignatureOQES oqe : resultListOqe) {
            weldCount = oqe.getValue();
        }

        return weldCount;
    }

    private String verifyWelderCount(String xrefId, String xrefSeq, String currentLayer, String welderCount) {
		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
    	Query query = em.createQuery(
                "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'WELD INTERMEDIATE OR FINAL LAYER' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc");

        query.setParameter("arg1", xrefId);
        query.setParameter("arg2", xrefSeq);

        List<RoutingSignature> resultList = query.getResultList();

        for (RoutingSignature resultLog : resultList) {
            System.out.println("ID FOR ROUTING SIGNATURES: ");
            System.out.println("ID: " + resultLog.getId() + " WELD LAYER: " + resultLog.getSubRoute());
        }

        Integer signsForCurrentLayer = 0;
        boolean welderCountMatches = true;
        boolean isFinalSignForLayer = false;

        System.out.println("verifyWelderCount results List size = " + resultList.size());
        if (resultList.size() > 0) {

            // for each signature record, we need to query the oqe table to get its
            // corresponding WELD_LAYER and WELDER_COUNT oqes (based on signatureId)
            for (RoutingSignature result : resultList) {
                long signatureId = result.getId();
                Query oqeQuery = em.createQuery(
                        "SELECT a from SignatureOQES a where  a.id.signatureId = :arg1 and (a.id.name = 'WELD_LAYER' or a.id.name = 'WELDER_COUNT')");
                oqeQuery.setParameter("arg1", signatureId);
                List<SignatureOQES> resultListOqe = oqeQuery.getResultList();
                String weldCount = "";
                String layer = "";

                System.out.println("SIgnature ID= " + signatureId);

                for (SignatureOQES oqe : resultListOqe) {
                    if (oqe.getName() != null && oqe.getName().trim().equals("WELDER_COUNT")) {
                        weldCount = oqe.getValue();
                    } else if (oqe.getName() != null && oqe.getName().trim().equals("WELD_LAYER")) {
                        layer = oqe.getValue();
                    }
                }

                // if the layer is equal to the currentLayer we are on, then we need to grab the
                // welder count off of it
                if (layer != null && layer.equals(currentLayer)) {
                    signsForCurrentLayer++;
                    // check to make sure the welderCount that was entered matches the welder counts
                    // entered for previous signs
                    if (!weldCount.equals(welderCount)) {
                        welderCountMatches = false;
                        break;
                    }
                }

            }

            // If signs for current layer equals the welder count.. then we know this is the
            // final sign for this layer.
            // NOTE: this logic is different than the logic that exists in the
            // VerifyWelderCountTransaction, it needs to be
            // treated differently for playthrough as opposed to a normal sign
            if (signsForCurrentLayer == Integer.parseInt(welderCount)) {
                isFinalSignForLayer = true;
            }
        }

        if (welderCountMatches == true && isFinalSignForLayer == true) {
            System.out.println("RETURNING F");
            return "F";
        } else if (welderCountMatches == true) {
            System.out.println("RETURNING Y");
            return "Y";
        } else {
            System.out.println("RETURNING N");
            return "N";
        }
    }

    private void clearRoutingPendingFlag(String xref, String routingType, BigDecimal changeNumber) {
        Query queryId = em.createQuery(
                "select a from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.changeNumber = :arg3");

        queryId.setParameter("arg1", xref);
        queryId.setParameter("arg2", routingType);
        queryId.setParameter("arg3", changeNumber);

        List<RoutingSignature> signatureList = queryId.getResultList();

        System.out
                .println("Clear Pending Flag on " + xref + " Routing Type " + routingType + " Sign ID " + changeNumber);

        for (RoutingSignature sig : signatureList) {
//			System.out.println("Clear Pending Flag on " + sig.getCorrectiveSignerId() + " Routing Type " + sig.getRoutingType());
            if (sig.getPending() != null && sig.getPending() != "") {
                sig.setPending(null);
                em.merge(sig);
            }
        }

    }

    private SimpleResponse createResponse(String results) {
        return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
    }

    private void setOutput(SimpleResponse response) {
        output = Chason.toString(response.generateJson());
    }

    private Integer determineChangeNumberForSignature(String xref) {
        Integer changeNumber = 1;

        Query queryOqe = em.createQuery("Select max(a.changeNumber) from RoutingSignature a where a.xrefId = :arg1");

        queryOqe.setParameter("arg1", xref);

        List<BigDecimal> maxChange = queryOqe.getResultList();

        if (maxChange != null && maxChange.size() > 0) {
            if (maxChange.get(0) != null) {
                for (BigDecimal max : maxChange) {
                    changeNumber = max.intValueExact() + 1;
                    break;
                }
            }
        }
        return changeNumber;
    }

    private BigDecimal getChangeNumberFromPendingKick(RoutingSignature routingSignatureJpa) {
        Query queryId = em.createQuery(
                "select a.changeNumber from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.signType = 'K' and a.pending = 'P'");

        queryId.setParameter("arg1", routingSignatureJpa.getXrefId());
        queryId.setParameter("arg2", routingSignatureJpa.getRoutingType());

        List requiredRoutings = queryId.getResultList();

        BigDecimal changeNumber = (BigDecimal) requiredRoutings.get(0);

        return changeNumber;
    }

    private List<String> getRequiredRoutings(String processType, String routingType) {
        Query queryOqe = em.createQuery(
                "Select a from RoutingTypeOqe a where a.id.processType = :arg1 and a.id.routingType = :arg2 and a.oqeRequired = 'Y'");

        queryOqe.setParameter("arg1", processType);
        queryOqe.setParameter("arg2", routingType);

        List<RoutingTypeOqe> requiredRoutings = queryOqe.getResultList();
        List<String> requiredRoutingStrings = new ArrayList<>();
        for (RoutingTypeOqe req : requiredRoutings) {
            requiredRoutingStrings.add(req.getOqeDisplayname());
        }

        return requiredRoutingStrings;
    }

    private void checkForRequiredOqes(List<String> requiredRoutingStrings, List<SignatureOQESJson> oqeList) {
        // if name of oqe matches up with required name from required oqe query, we need
        // to make sure that value
        // is not blank or null.
        for (SignatureOQESJson oqe : oqeList) {
            if (oqe.getId() != null) {
                if (requiredRoutingStrings.contains(oqe.getName())) {
                    if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
                        throw new BadRequestException("Required oqe fields cannot be blank. The required oqe "
                                + oqe.getName() + " did not have a value.");
                    }
                }
            } else {
                throw new BadRequestException(
                        "No Id was provided for the oqe record. The id is composed of a name as well as a signatureId.");
            }
        }
    }

    private String getNextRouting(String routingType, String processType, String signType, String condition) {
        Query queryId = em.createQuery(
                "select a.id.nextRoutingType from StateTransition a where a.id.currentRoutingType = :arg1 and a.id.processType = :arg2"
                        + " and a.id.action = :arg3 and a.id.condition = :arg4");

        queryId.setParameter("arg1", routingType);
        queryId.setParameter("arg2", processType);
        queryId.setParameter("arg3", signType);
        queryId.setParameter("arg4", condition);

        // Need to get a "List" when you get the query results, however this should
        // always just be one record.
        List<String> nextRoutingList = queryId.getResultList();

        String nextRouting = "";

        // System.out.println("ROUTING TYPE IS " + routingType);
        // System.out.println("PROCESS TYPE IS " + processType);
        // System.out.println("SIGN TYPE IS " + signType);
        // System.out.println("CONDITION IS " + condition);

        if (nextRoutingList != null && nextRoutingList.size() > 0) {
            try {
                nextRouting = nextRoutingList.get(0);
            } catch (Throwable e) {
                System.out.println("Unable to find next routing/state in the state transition table");
                throw new BadRequestException("Unable to find next routing/state in the state transition table");
            }
        } else {
            System.out.println("Unable to find next routing/state in the state transition table");
            throw new BadRequestException("Unable to find next routing/state in the state transition table");
        }

        return nextRouting;
    }

    private void insertOrUpdateOverallDataTable(String xref, String sequence, String username, String processType,
                                                String routingType, String jointNumber, String hull, String nextRouting, Timestamp dateTime) {
        Query queryForXref = em.createQuery("select a from OverallData a where a.xrefId = :arg1");

        queryForXref.setParameter("arg1", xref);

        List<OverallData> overallDataList = queryForXref.getResultList();

        OverallData overallDataJpa = new OverallData();

        overallDataJpa.setXrefId(xref);
        overallDataJpa.setCurrentXrefSeq(sequence);
        overallDataJpa.setHull(hull);
        overallDataJpa.setJointNo(jointNumber);
        overallDataJpa.setLastModified(dateTime);
        overallDataJpa.setLastModifiedUser(username);
        overallDataJpa.setProcessType(processType);

        // If we get COMPLETE back from the state transition table, that means we have
        // signed off on the final route step for this process type, in that case
        // we want to set the routing to stay at the final route step for this process type, but have the status set to
        // signed
        if (determineIfXrefComplete(nextRouting)) {
            overallDataJpa.setStatus("S");
            overallDataJpa.setCurrentRouting(routingType);
        }
        // If we do not get COMPLETE back from the state transition table, then we are
        // moving on to our next routing step
        // in that case we will set the current routing to the one we will be
        // transitioning to, and set the status to open
        else {
            overallDataJpa.setStatus("O");
            overallDataJpa.setCurrentRouting(nextRouting);
        }

        // if the xref already exists in the table, we need to update the record
        if (overallDataList.size() > 0) {
            // Had to add this because the editorialLastRouting was getting wiped out at
            // this point. If the xref exists, we want to get that value from it
            OverallData existingOverallData = overallDataList.get(0);
            overallDataJpa.setEditorialLastRouting(existingOverallData.getEditorialLastRouting());

            em.merge(overallDataJpa);
        }
        // if the xref does not yet exist, we need to insert it into the table
        else {
            em.persist(overallDataJpa);
        }
    }

    private boolean determineIfXrefComplete(String nextRouting) {
        if (nextRouting.equals("COMPLETE")) {
            return true;
        } else {
            return false;
        }
    }

    private void updateRoutingsSummaryTable(String xref, String sequence, String processType, String routingType,
                                            String nextRoutingType, String signType) {

        // GET the current records from the table so we can set all of the appropriate
        // values.. Tried skipping this step
        // with JPA it seems you cannot update a record if certain columns are set to
        // null

//		System.out.println("CURRENT ROUTING TO SET TO N IS : " + routingType);
//		System.out.println("CURRENT ROUTING SIGN TYPE TO SET IS : " + signType);
//		System.out.println("NEXT ROUTING TO SET TO N IS : " + nextRoutingType);

        Query queryForCurrentRouting = em.createQuery(
                "select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

        queryForCurrentRouting.setParameter("arg1", xref);
        queryForCurrentRouting.setParameter("arg2", sequence);
        queryForCurrentRouting.setParameter("arg3", processType);
        queryForCurrentRouting.setParameter("arg4", routingType);

        List<RoutingsSummary> currentRoutingList = queryForCurrentRouting.getResultList();

        RoutingsSummary currentRouting;

        if (currentRoutingList != null) {
            currentRouting = currentRoutingList.get(0);
        } else {
            throw new BadRequestException("Unable to find record for xref in routing summary table");
        }

        // update the current routing to be signed/kick/or partial, and change
        // current_routing field to N
        currentRouting.setStatus(signType);
        currentRouting.setCurrentRouting("N");

        em.merge(currentRouting);

        // If we are signing for FINAL NDT we do not need to update the next routing
        // since there isn't one. The exception is if we are kicking the FINAL NDT for
        // P2. In this case
        // we go to UNSAT CORRECTED routing
        // For POLY if we are kicking NQCE we still want to step into this code
        // Same goes for LEAD with QA NQC REVIEW (final routing for B4, C4, F1, F4, L3,
        // and L6) and PIP UT INSP (final routing for P1 lead)
        if (!nextRoutingType.equals("COMPLETE")) {
            Query queryForNextRouting = em.createQuery(
                    "select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

            queryForNextRouting.setParameter("arg1", xref);
            queryForNextRouting.setParameter("arg2", sequence);
            queryForNextRouting.setParameter("arg3", processType);
            queryForNextRouting.setParameter("arg4", nextRoutingType);

            List<RoutingsSummary> nextRoutingList = queryForNextRouting.getResultList();

            RoutingsSummary nextRouting;

            if (nextRoutingList != null) {
                try {
                    nextRouting = nextRoutingList.get(0);
                } catch (Throwable e) {
                    throw new BadRequestException("Unable to find record for xref in routing summary table");
                }
            } else {
                throw new BadRequestException("Unable to find record for xref in routing summary table");
            }

            // change next routing to be open, also change current_routing field to Y
            nextRouting.setStatus("O");
            nextRouting.setCurrentRouting("Y");
            nextRouting.setActivated("Y");

            em.merge(nextRouting);
        }

    }

    private void activateOrDeactivateBasedOnStopLight(String xref, String sequence, String processType, String stopLightStatus) {

        Query queryForPlyCheck = em.createQuery(
                "select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

        queryForPlyCheck.setParameter("arg1", xref);
        queryForPlyCheck.setParameter("arg2", sequence);
        queryForPlyCheck.setParameter("arg3", processType);
        queryForPlyCheck.setParameter("arg4", "PLY CHECK");

        List<RoutingsSummary> plyCheckRoutingList = queryForPlyCheck.getResultList();

        RoutingsSummary plyCheckRouting;

        if (plyCheckRoutingList != null) {
            plyCheckRouting = plyCheckRoutingList.get(0);
        } else {
            throw new BadRequestException("Unable to find record for xref in routing summary table");
        }

        if (stopLightStatus.equals("GREEN")) {
            plyCheckRouting.setActivated("N");
        } else if (stopLightStatus.equals("RED") || stopLightStatus.equals("YELLOW")) {
            plyCheckRouting.setActivated("Y");
        }


        em.merge(plyCheckRouting);

    }


    // Method for Regular Kick scenario on WELD INTO OR FINAL P2 Routing.
    // Get the list of all WELD I/F signatures in proper order and set the last one
    // to be kicked. Update modified time of this kicked signature.

    private void setLastLayerSignatureToKick(String xref, String sequence, String routingToBeKicked) {

        Query q = em.createQuery(
                "select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and (a.kicked = null) order by a.subRoute, a.changeNumber, a.dateTime asc"); // ASC
        // order
        // probably
        // not
        // needed
        // and
        // default
        // behavior
        // but
        // just
        // to
        // be
        // safe
        // with
        // JPA.

        q.setParameter("arg1", xref);
        q.setParameter("arg2", sequence);
        q.setParameter("arg3", routingToBeKicked);

        List<RoutingSignature> signaturesToBeKicked = q.getResultList();

        // If we have at least one Weld Int or Final valid Signature we mark the first
        // one from the list as being kicked and update the time.
        // The list is already ordered correctly in descending order.
        if (signaturesToBeKicked.size() > 0) {

            RoutingSignature lastWeldIntOrFinalSignature = signaturesToBeKicked.get(signaturesToBeKicked.size() - 1); // Last
            // signature
            // in
            // list

            System.out.println(lastWeldIntOrFinalSignature.getId() + " Change Number: "
                    + lastWeldIntOrFinalSignature.getChangeNumber() + " Created Time: "
                    + lastWeldIntOrFinalSignature.getDateTime() + " Layer: "
                    + lastWeldIntOrFinalSignature.getSubRoute());

            lastWeldIntOrFinalSignature.setKicked("K");
            lastWeldIntOrFinalSignature.setModifiedTime(new Timestamp(new Date().getTime()));
            em.merge(lastWeldIntOrFinalSignature);
        }

    }

    @Override
    public String getOutput() {
        return Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(output)).generateJson());
    }
}
