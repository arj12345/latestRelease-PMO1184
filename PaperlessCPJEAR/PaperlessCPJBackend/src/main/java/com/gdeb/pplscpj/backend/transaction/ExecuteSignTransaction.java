package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.LockModeType;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AdminUpdateRecordJson;
import com.gdeb.pplscpj.backend.json.AttachmentJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.routings.OptionalP2;
import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.PaperlessUtils;
import com.gdeb.pplscpj.util.UserAuthException;
import com.google.gson.JsonElement;

public class ExecuteSignTransaction extends Transaction {

	private byte[] content;
	private String output;

	private static final String DO_NOT_CLEAR = "DO_NOT_CLEAR";

	// POLY
	private static final String PLY_LAYER = "PLY LAYER";
	private static final String PLY_CHECK = "PLY CHECK";
	private static final String GO_PLY_CHECK_CONDITION = "G02PLYCHECK";

	//CGOLDM-2028 Special P1 NN case where this routing cannot be marked as Kick.  Part of WELD INT OR FINAL grouping for P1 with a
	//kick forward combo from INT LAYER INSPECTION routing.
	private static final String INT_KICK_REWORK = "INT KICK REWORK";


	public ExecuteSignTransaction(EntityManager em, SessionContext sc, byte[] content) {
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

		// If this is a corrective sign get the Pending Kick Record and the change
		// number from this record.
		if (signRecord.isCorrectiveSign()) {
			changeNumber = getChangeNumberFromPendingKick(routingSignatureJpa);
			routingSignatureJpa.setChangeNumber(changeNumber);
		} else {
			changeNumber = BigDecimal.valueOf(determineChangeNumberForSignature(routingSignatureJpa.getXrefId()));
			routingSignatureJpa.setChangeNumber(changeNumber);
		}

		List<String> requiredRoutingStrings = getRequiredRoutings(processType, routingType);

		// Outdated method, now checked on front end
		// checkForRequiredOqes(requiredRoutingStrings, oqeList);

		em.persist(routingSignatureJpa);

		// The children table foreign key constraints to signatures table might not
		// recognized unless we explicitly call flush to insert the record into table.
		// This does not mean that the transaction will commit so if anything fails
		// within the transaction everything will still gracefully roll back.
		em.flush();

		updateOQERecords(signatureId, oqeCollections);

		updateAttachmentRecords(signatureId, oqeAttachments);

		// Special Case for WELD INT OR FINAL Kicks where we need to use "NONE" even
		// though the condition is passed in as DO_NOT_CLEAR
		String nextRouting = "";

		if (condition.equals(DO_NOT_CLEAR)) {
			nextRouting = getNextRouting(routingType, processType, signType, "NONE");
		} else {

			// CGOLD-1671 If POLY and kick condition derive special conditions when needed
			// for proper state transition
			if (processType.equals("POLY") && signType.equals("K")) {
				condition = getDerivedCondition(routingSignature, routingType, processType, signType, condition);
			}

			nextRouting = getNextRouting(routingType, processType, signType, condition);
		}

		// If this is a corrective sign
		if (signRecord.isCorrectiveSign()) {
//			playThroughToNextRouting(adminUpdateAllPrevsAndKicks, nextRouting, routingSignatureJpa, processType,
//					jointNumber, hull, changeNumber, routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
//					stopLightStatus, exclusionInspection);

			// removed playthrough logic for a simpler approach

			// Clear the Admin Update Kick Record's pending flag
			clearRoutingPendingFlag(routingSignatureJpa.getXrefId(), routingType, changeNumber);

			getNextRoutingFromCorrectiveSign(adminUpdateAllPrevsAndKicks, routingSignatureJpa, processType, jointNumber,
					hull, routingSignatureJpa.getXrefId());
		}
		// If this is a regular sign
		else {
			System.out.println("Current Routing: " + routingType);
			System.out.println("Next Routing: " + nextRouting);

			insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
					routingSignatureJpa.getUsername(), processType, routingType, jointNumber, hull, nextRouting,
					routingSignatureJpa.getDateTime());

			insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
					routingSignatureJpa.getUsername(), processType, jointNumber, hull, nextRouting,
					routingSignatureJpa.getDateTime(), routingSignatureJpa.getRoutingType(), signType);

			updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType,
					routingType, nextRouting, routingSignatureJpa.getSignType());
		}
		
		if(routingType.equals("PLY PRE") && stopLightStatus != null && !stopLightStatus.isEmpty()) {
			// get the stoplight oqe
			SignatureOQESJson stopLightStatusOqe = oqeCollections.stream().filter(oqe -> oqe.getName() != null && oqe.getName().equals("POLY_STOPLIGHT_STATUS")).findFirst().orElse(null);
			if(stopLightStatusOqe!=null) {
				String stopLightStatusOqeValue = stopLightStatusOqe.getValue();
				activateOrDeactivateBasedOnStopLight(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType, stopLightStatusOqeValue);
			}
		}

		// If this sign is a CPJ regular kick sign then a query is needed to get all the
		// existing signatures or prevs for the routing that is being kicked
		// This should match with the NextRouting on a kick. e.g. PRE-TACK INSP kick
		// will go to nextRouting FIT. valid FIT signs or prevs will then marked and
		// updated
		// with Kick flag. For P2 joints a special case is required during WELD INT OR
		// FINAL kicked signatures where we leave everything alone using the
		// DO_NOT_CLEAR condition flag.
		//CGOLDM-2028 Updated to not mark INT KICK REWORK routing as kick.
		if (signType.equals("K") && !condition.equals(DO_NOT_CLEAR) && !nextRouting.equals(INT_KICK_REWORK)) {
			setSignaturesToKick(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType, routingType, nextRouting);
		} else if (condition.equals(DO_NOT_CLEAR)) {
			setLastLayerSignatureToKick(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), nextRouting);
		}

		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();

		output = nextRouting;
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
		}
		else {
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

	private void playThroughToNextRouting(List<AdminUpdateRecordJson> adminUpdateAllPrevsAndKicks, String nextRouting,
			RoutingSignature routingSignatureJpa, String processType, String jointNumber, String hull,
			BigDecimal changeNumber, String xrefId, String xrefSeq, String stopLightStatus,
			boolean exclusionInspection) {
		// play through each prev or regular sign until it hits the first kick or there
		// are no more valid signatures
		boolean playThrough = true;

		while (playThrough) {
			for (AdminUpdateRecordJson record : adminUpdateAllPrevsAndKicks) {

				System.out.println("\nAnalyzing a possible Play Through Kick/Prev/Reg. Signature: "
						+ record.getRoutingType() + " - " + record.getSignType() + " - " + record.getId()
						+ " condition: " + record.getCondition());

				if (record.getRoutingType().equals(nextRouting)) {
					// If the play thru has already started and we find a admin update kick
					// then we need to stop any further play thru's and
					// finish up this transaction.
					if (record.getSignType().equals("K")) {
						System.out.println("A Admin Update Editorial Kick record was found.  Stop the play through.");
						playThrough = false; // end the play through and while loop
						break;
						//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
					} else if ((record.getSignType().equals("P") || record.getSignType().equals("S"))
							&& !record.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")
							&& !record.getRoutingType().equals(PLY_LAYER) && !record.getRoutingType().equals(PLY_CHECK)
							&& !record.getRoutingType().equals("PIP TRADE RTI")
							&& !record.getRoutingType().equals("BURN JS RTI")
							&& !record.getRoutingType().equals("CAULK JS RTI")) {

						nextRouting = getNextRouting(record.getRoutingType(), processType, "S", "NONE");
						System.out.println(
								"A Valid Signature Record (Reg. Sign or AU Prev) was found.  Play through this routing and go to next routing = "
										+ nextRouting);

						clearRoutingPendingFlag(routingSignatureJpa.getXrefId(), record.getRoutingType(), changeNumber);

						insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(),
								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
								record.getRoutingType(), jointNumber, hull, nextRouting,
								routingSignatureJpa.getDateTime());

						insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(),
								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
								jointNumber, hull, nextRouting, routingSignatureJpa.getDateTime(), routingSignatureJpa.getRoutingType(),
								record.getSignType());

						updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
								processType, record.getRoutingType(), nextRouting, "S");

//					return nextRouting;
						//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
					} else if ((record.getSignType().equals("P") || record.getSignType().equals("S"))
							&& record.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")) {
						String finalLayerAnswer = "N";

						long idLong = Long.parseLong(record.getId());

						String weldCount = getWeldCount(idLong);

						Query subRouteQuery = em
								.createQuery("Select a.subRoute from RoutingSignature a where a.id = :arg1");

						subRouteQuery.setParameter("arg1", idLong);

						List<BigDecimal> resultList = (List<BigDecimal>) subRouteQuery.getResultList();

						BigDecimal subRoute = resultList.get(0);

						String currentWeldLayer = subRoute.toString();

						String verify = verifyWelderCount(xrefId, xrefSeq, currentWeldLayer, weldCount);

						// if this is the final sign for this layer
						if (verify.equals("F")) {
							//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
							Query sigsForLayerQuery = em.createQuery(
									"Select a.id from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.subRoute = :arg3 and a.kicked = null and a.signType != 'K' and a.routingType = 'WELD INTERMEDIATE OR FINAL LAYER'");

							sigsForLayerQuery.setParameter("arg1", xrefId);
							sigsForLayerQuery.setParameter("arg2", xrefSeq);
							sigsForLayerQuery.setParameter("arg3", subRoute);

							List<Long> resultListSigsForLayer = (List<Long>) sigsForLayerQuery.getResultList();

							for (Long sigId : resultListSigsForLayer) {
								Query oqeQuery = em
										.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
								oqeQuery.setParameter("arg1", sigId);

								List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

								for (SignatureOQES oqe : resultListOqe) {
									if (oqe.getName() != null && oqe.getName().trim().equals("FINAL_LAYER")) {
										String finalLayer = oqe.getValue();
										if (finalLayer != null && finalLayer.equals("YES")) {
											finalLayerAnswer = "Y";
										}
									}
								}

							}
						}
						if (finalLayerAnswer.equals("N")) {
							nextRouting = getNextRouting(record.getRoutingType(), processType, "S", "FINAL_LAYER_NO");
							System.out.println(
									"A Valid Signature Record (Reg. Sign or AU Prev) was found.  Play through this routing and go to next routing = "
											+ nextRouting);
						} else if (finalLayerAnswer.equals("Y")) {
							nextRouting = getNextRouting(record.getRoutingType(), processType, "S", "FINAL_LAYER_YES");
							System.out.println(
									"A Valid Signature Record (Reg. Sign or AU Prev) was found.  Play through this routing and go to next routing = "
											+ nextRouting);
						}

						clearRoutingPendingFlag(routingSignatureJpa.getXrefId(), record.getRoutingType(), changeNumber);

						insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(),
								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
								record.getRoutingType(), jointNumber, hull, nextRouting,
								routingSignatureJpa.getDateTime());

						insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(),
								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
								jointNumber, hull, nextRouting, routingSignatureJpa.getDateTime(), routingSignatureJpa.getRoutingType(),
								record.getSignType());

						updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
								processType, record.getRoutingType(), nextRouting, "S");
					} else if ((record.getSignType().equals("P") || record.getSignType().equals("S"))
							&& (record.getRoutingType().equals(PLY_LAYER)
									|| record.getRoutingType().equals(PLY_CHECK))) {

						String derivedCondition = "NONE";

						long idLong = Long.parseLong(record.getId());

						Query subRouteQuery = em
								.createQuery("Select a.subRoute from RoutingSignature a where a.id = :arg1");

						subRouteQuery.setParameter("arg1", idLong);

						List<BigDecimal> resultList = (List<BigDecimal>) subRouteQuery.getResultList();

						BigDecimal subRoute = resultList.get(0);

						Integer currentLayer = subRoute.intValue();

						// System.out.println("CURRENT LAYER IS " + currentLayer);
						// System.out.println("STOPLIGHT STATUS IS " + stopLightStatus);

						if (record.getRoutingType().equals(PLY_LAYER)) {
							if (stopLightStatus != null && stopLightStatus.equals("RED")) {
								derivedCondition = "RED";
							} else if (stopLightStatus != null
									&& (stopLightStatus.equals("YELLOW") || stopLightStatus.equals("GREEN"))) {

								Integer modulusThree = (currentLayer - 1) % 3;

								if (currentLayer == 1 || (modulusThree == 0)) {
									derivedCondition = "YELLOW";
								}
							}
							if (derivedCondition.equals("NONE")) {// We did not derive this is a yellow or red light
																	// transition, need to check for final layer
								Query oqeQuery = em
										.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
								oqeQuery.setParameter("arg1", idLong);

								List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

								for (SignatureOQES oqe : resultListOqe) {
									if (oqe.getName() != null && oqe.getName().trim().equals("LAST_LAYER")) {
										String lastLayer = oqe.getValue();
										if (lastLayer != null && lastLayer.equals("YES")) {
											derivedCondition = "FINAL_LAYER=YES";
										} else if (lastLayer != null && lastLayer.equals("NO")) {
											derivedCondition = "FINAL_LAYER=NO";
										}
									}
								}
							}

							// System.out.println("DERIVED CONDITION IS " + derivedCondition);

							nextRouting = getNextRouting(record.getRoutingType(), processType, "S", derivedCondition);
						} else if (record.getRoutingType().equals(PLY_CHECK)) {
							Query sigsForLayerQuery = em.createQuery(
									"Select a.id from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.subRoute = :arg3 and a.kicked = null and a.signType != 'K' and a.routingType = 'PLY LAYER'");

							sigsForLayerQuery.setParameter("arg1", xrefId);
							sigsForLayerQuery.setParameter("arg2", xrefSeq);
							sigsForLayerQuery.setParameter("arg3", subRoute);

							List<Long> resultListSigsForLayer = (List<Long>) sigsForLayerQuery.getResultList();

							for (Long sigId : resultListSigsForLayer) {
								Query oqeQuery = em
										.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
								oqeQuery.setParameter("arg1", sigId);

								List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

								for (SignatureOQES oqe : resultListOqe) {
									if (oqe.getName() != null && oqe.getName().trim().equals("LAST_LAYER")) {
										String lastLayer = oqe.getValue();
										if (lastLayer != null && lastLayer.equals("YES")) {
											derivedCondition = "FINAL_LAYER=YES";
										}
									}
								}

							}

							nextRouting = getNextRouting(record.getRoutingType(), processType, "S", derivedCondition);
						} else if ((record.getSignType().equals("P") || record.getSignType().equals("S"))
								&& (record.getRoutingType().equals("PIP TRADE RTI")
										|| record.getRoutingType().equals("BURN JS RTI")
										|| record.getRoutingType().equals("CAULK JS RTI"))) {
							String remainingBadges = verifyBadgesAndSignCount(routingSignatureJpa.getXrefId(),
									routingSignatureJpa.getXrefSeq(), record.getRoutingType());

							if (remainingBadges.equals("1")) {
								if ((record.getRoutingType().equals("PIP TRADE RTI")
										|| record.getRoutingType().equals("BURN JS RTI")) && exclusionInspection) { // if
																													// we
																													// are
																													// on
																													// LEADP1
																													// and
																													// there
																													// is
																													// an
																													// exclusion
																													// inspection
																													// value
									nextRouting = getNextRouting(record.getRoutingType(), processType, "S",
											"FINAL_SIGN_PANEL");
								} else {
									nextRouting = getNextRouting(record.getRoutingType(), processType, "S",
											"FINAL_SIGN");
								}
							} else if (!remainingBadges.equals("1")) {
								nextRouting = getNextRouting(record.getRoutingType(), processType, "S", "INTERIM_SIGN");
							}
						}

						clearRoutingPendingFlag(routingSignatureJpa.getXrefId(), record.getRoutingType(), changeNumber);

						insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(),
								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
								record.getRoutingType(), jointNumber, hull, nextRouting,
								routingSignatureJpa.getDateTime());

						insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(),
								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
								jointNumber, hull, nextRouting, routingSignatureJpa.getDateTime(), routingSignatureJpa.getRoutingType(),
								record.getSignType());

						updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
								processType, record.getRoutingType(), nextRouting, "S");
					}
				} else {
					System.out.println("Next Routing " + nextRouting + " and current analyzed routing "
							+ record.getRoutingType() + " do not match, go to next play through routing.");
				}
			}

			playThrough = false; // end the play through and while loop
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
		// Updated to have the same sorting as our GetSignaturesForXrefTransaction. The fact that these were not ordered the same before caused issues when having multipl editorial kicks on a routing (ex. WELD INT I/F)
		Query queryId = em.createQuery(
				"select a.changeNumber from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.signType = 'K' and a.pending = 'P' order by a.subRoute, a.changeNumber, a.dateTime");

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

	// CGOLD-1671 Method currently only used for POLY but can be updated as needed
	// for different processTypes
	private String getDerivedCondition(RoutingSignatureJson routingSignature, String routingType, String processType,
			String signType, String condition) {

		String derivedCondition = condition;

		int polyLayerI = -1; // Default, not all signatures have a subroute value for layers.

		if (routingType.equals(PLY_LAYER)) {
			polyLayerI = routingSignature.getSubRoute().intValue();
		}

		System.out.println("Current Poly Layer #: " + polyLayerI);

		Query q = em.createQuery(
				"SELECT a FROM RoutingSignature a WHERE a.xrefId = :arg1 AND a.xrefSeq = :arg2 AND a.subRoute = :arg3 AND a.kicked = null AND a.signType != 'K' AND a.routingType = 'PLY CHECK'");

		Query q1 = em.createQuery(
				"SELECT a FROM RoutingSignature a WHERE a.xrefId = :arg1 AND a.xrefSeq = :arg2 AND (a.routingType = 'PLY LAYER' OR a.routingType = 'PLY CHECK') AND (a.signType = 'S' OR a.signType = 'P') AND (a.kicked = null) ORDER BY a.id DESC"); // ASC
																																																														// order
		if (routingType.equals(PLY_LAYER) && polyLayerI == 1) { // Poly Layer 1 needs to go back to PLY PRE
			derivedCondition = "LAYER=01";
		} else if (routingType.equals(PLY_LAYER) && polyLayerI > 1) { // Poly Layer > 1 needs to query and determine if
																		// we kick PLY LAYER or PLY CHECK

			q.setParameter("arg1", routingSignature.getXrefId());
			q.setParameter("arg2", routingSignature.getXrefSeq());
			q.setParameter("arg3", polyLayerI - 1); // Check on current layer minus one

			List<RoutingSignature> plyCheckSignatures = q.getResultList();

			System.out.println("Poly Check Signatures: " + plyCheckSignatures);

			if (plyCheckSignatures.size() > 0) { // Valid ply check found set condition to state transition
				derivedCondition = GO_PLY_CHECK_CONDITION;
			}

		} else if (routingType.equals("NQCI")) { // NQCI is similar to PLY LAYER but does not know latest subroute. Need
													// to query on the last valid layer and determine if it is PLY LAYER
													// or PLY CHECK

			q1.setParameter("arg1", routingSignature.getXrefId());
			q1.setParameter("arg2", routingSignature.getXrefSeq());

			List<RoutingSignature> plyLayerAndCheckSignatures = q1.getResultList();

			System.out.println("Poly Last Valid Signature: " + plyLayerAndCheckSignatures.get(0));
			System.out
					.println("Poly Last Signature Routing Type: " + plyLayerAndCheckSignatures.get(0).getRoutingType());

			if (plyLayerAndCheckSignatures.size() > 0
					&& plyLayerAndCheckSignatures.get(0).getRoutingType().equals(PLY_CHECK)) { // Valid ply check found
																								// set condition to
																								// state transition
				derivedCondition = GO_PLY_CHECK_CONDITION;
			}

		}

		return derivedCondition;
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

		if (nextRoutingList != null) {
			try {		
				nextRouting = nextRoutingList.get(0);
			}catch(Throwable e) {
				throw new BadRequestException("Unable to find next routing/state in the state transition table");
			}
		} else {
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
		// signed off on FINAL NDT, in that case
		// we want to set the routing to stay at FINAL NDT, but have the status set to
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
				}catch(Throwable e) {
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

		if(stopLightStatus.equals("GREEN")) {
			plyCheckRouting.setActivated("N");
		}
		else if(stopLightStatus.equals("RED") || stopLightStatus.equals("YELLOW")) {
			plyCheckRouting.setActivated("Y");
		}


		em.merge(plyCheckRouting);

	}

	private void setSignaturesToKick(String xref, String sequence, String processType, String currentRouting, String routingToBeKicked) {

		//PMO 1184 Drop 3 - CGOLDM-2731 - for P2 there are now scenarios where you can kick back multiple steps (ex. WELD INT OR FINAL back to FIT)
		//in these cases we need to kick all route steps in between
		//changed to call this everytime for P2, whether it is just 1 kick back, or multiple steps back
		if(processType.equals("P2") || processType.equals("P1")) {
			if(routingToBeKicked != null && routingToBeKicked.equals("WELD INTERMEDIATE OR FINAL LAYER")) {
				kickLastLayerWeldIF(xref, sequence, processType, currentRouting, routingToBeKicked);
			}else {
				checkForMultiKickScenario(xref, sequence, processType, currentRouting, routingToBeKicked);
			}
		}
		else {
			Query q = em.createQuery(
					"select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and (a.kicked = null) order by  a.id desc");

			q.setParameter("arg1", xref);
			q.setParameter("arg2", sequence);
			q.setParameter("arg3", routingToBeKicked);

			List<RoutingSignature> signaturesToBeKicked = q.getResultList();

			if (routingToBeKicked.equals(PLY_LAYER) || routingToBeKicked.equals(PLY_CHECK)
					|| routingToBeKicked.equals("PIP TRADE RTI") || routingToBeKicked.equals("BURN JS RTI")
					|| routingToBeKicked.equals("CAULK JS RTI")) { // CGOLD-1671
				signaturesToBeKicked.get(0).setKicked("K"); // Valid Signatures already sorted in descending order. Only
															// kick the most recent signature
			} else {

				for (RoutingSignature signature : signaturesToBeKicked) {
					signature.setKicked("K");
					signature.setModifiedTime(new Timestamp(new Date().getTime()));
					em.merge(signature);
				}
			}
		}
	}

	//PMO-1184 Drop 3 we are changing the way we handle kicks when weld i/f is the routing to be kicked to. In that case, we just want to kick the last layer signatures and open the routing
	private void kickLastLayerWeldIF(String xref, String sequence, String processType, String currentRouting, String routingToBeKicked) {
		
		Query existingSignsQuery;
		
		//Get all of the existing weld i/f signs that are not flagged as kicked. this includes partials
		existingSignsQuery = em.createQuery("SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P' or a.signType = 'Z') and a.kicked is NULL order by a.id desc");

		existingSignsQuery.setParameter("arg1", xref);
		existingSignsQuery.setParameter("arg2", sequence);
		existingSignsQuery.setParameter("arg3", routingToBeKicked);
		
		List<RoutingSignature> signatureList = existingSignsQuery.getResultList();
		
		//We then want to get the highest subroute so that we can get all signatures with that subroute and kick those only
		BigDecimal maxSubroute = null;
		
		for(RoutingSignature signature : signatureList) {
			if(signature.getSubRoute() != null) {
				if(maxSubroute == null ||  signature.getSubRoute().compareTo(maxSubroute) > 0) {
					maxSubroute = signature.getSubRoute();
				}
			}
		}
		
		for(RoutingSignature signature : signatureList) {
			if(signature.getSubRoute().equals(maxSubroute)) {
				signature.setKicked("K"); //TODO this was being set to P sometimes in the new UI. For now forcing to "K" but should review why that was happening in the first place 
				signature.setModifiedTime(new Timestamp(new Date().getTime()));
				em.merge(signature);
			}
		}
	}
		
	
	private void checkForMultiKickScenario(String xref, String sequence, String processType, String currentRouting, String routingToBeKicked) {
		Query routingTableQuery = em.createQuery("Select a from Routing a where a.id.processType = :arg1 order by a.routingOrder, a.routingOrderSecondary ASC");

		routingTableQuery.setParameter("arg1", processType);
		
		List<Routing> allRoutings = routingTableQuery.getResultList();
		
		// get the routing we are kicking to so we can determine what routing order it is, this will be our lower bound
		Routing lowerBoundRouting = allRoutings.stream().filter(routing -> routing.getId().getRoutingType().equals(routingToBeKicked)).findFirst().orElse(null);

		// get the current routing so we can determine what routing order it is, this will be our upper bound
		Routing upperBoundRouting = allRoutings.stream().filter(routing -> routing.getId().getRoutingType().equals(currentRouting)).findFirst().orElse(null);

		Integer lowerBound = lowerBoundRouting != null ? lowerBoundRouting.getRoutingOrder().intValue() : 0;
		
		Integer upperBound = upperBoundRouting != null ? upperBoundRouting.getRoutingOrder().intValue() : 0;
		
		//This is going to give us a list of all of our routings starting at the lowest index (the one we are kicking to) up to the highest index (the one we are kicking from)
		List<Routing> allRoutingsToBeKicked = allRoutings.stream().filter(routing -> routing.getRoutingOrder().intValue()>=lowerBound && routing.getRoutingOrder().intValue()<=upperBound).collect(Collectors.toList());

		// find good signatures for these routings and flag them as kicked
		for(Routing routing : allRoutingsToBeKicked) {
			String routingType = routing.getId().getRoutingType();
			
			Query existingSignsQuery;
			
			//PMO-1184 Drop 3 we changed the way we handle weld int or final. Partials are now treated more like real valid signatures. So when kicking weld i/f we need to kick those as well
			if(routing.getId().getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")) {
				existingSignsQuery = em.createQuery(
						"SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P' or a.signType = 'Z') and a.kicked is NULL order by a.id desc");
			}
			else {
				existingSignsQuery = em.createQuery(
						"SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc");
				
			}
			
			existingSignsQuery.setParameter("arg1", xref);
			existingSignsQuery.setParameter("arg2", sequence);
			existingSignsQuery.setParameter("arg3", routingType);
			
			List<RoutingSignature> signatureList = existingSignsQuery.getResultList();
			
			for(RoutingSignature signature : signatureList) {
				signature.setKicked("K"); //TODO this was being set to P sometimes in the new UI. For now forcing to "K" but should review why that was happening in the first place 
				signature.setModifiedTime(new Timestamp(new Date().getTime()));
				em.merge(signature);
			}
			
			// For each of these routing types get its routingsSummary row and set the status to O for open
			Query queryForAllRoutings = em.createQuery(
					"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.routingType = :arg3");

			queryForAllRoutings.setParameter("arg1", xref);
			queryForAllRoutings.setParameter("arg2", sequence);
			queryForAllRoutings.setParameter("arg3", routingType);
			
			List<RoutingsSummary> routingsSummaryList = queryForAllRoutings.getResultList();
			
			for(RoutingsSummary routingsSummary : routingsSummaryList) {
				//if an optional routing like "GRADE A" was kicked, we now want to hide that from the routing summary area
				//added to the end of the if statement. If the routing we are kicking TO is one of the optionals, we do not want to deactivate it since it is about to become the current routing
				if(processType.equals("P2") && OptionalP2.includes(routingsSummary.getId().getRoutingType()) && !routingToBeKicked.equals(routingsSummary.getId().getRoutingType())){
					routingsSummary.setActivated("N");
				}
				routingsSummary.setStatus("K");
				em.merge(routingsSummary);
			}
			
		}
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
