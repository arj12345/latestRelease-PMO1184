package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.text.DecimalFormat;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.CutChitRequestJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.db.model.Comment;
import com.gdeb.pplscpj.db.model.CommentPK;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.RoutingsSummaryPK;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.PaperlessUtils;
import com.gdeb.pplscpj.util.UserAuthException;
import com.google.common.collect.Lists;
import com.google.gson.JsonElement;

public class ExecuteCutChitTransaction extends Transaction {

	private byte[] content;
	private String output;
	private static final String CUT_CHIT = "CutChit";

	private final String ROUTINGS_QUERY = "SELECT A FROM Routing A where a.id.processType = :arg1";
	private final String GET_OVERALL_DATA_QUERY = "SELECT A FROM OverallData A where a.xrefId = :arg1";

	public ExecuteCutChitTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {

		CutChitRequestJson json = null;

		String nextRouting = "";
		String cutChitRouting = "";

		String xrefId = "";
		String xrefSeq = "";
		Integer nextSequenceI = -1;
		String comment = "";
		String processCode = "";
		String processDescription = "";
		String deficiencyCode = "";
		String deficiencyDescription = "";
		String userDept = "";
		String userId = "";
		String userBadge = "";
		String processType = "";
		String lastModified = "";
		//If we passed in "COMPLETE" as the cutChitRouting, we want to make sure we are setting the overall data tables value correctly, we do not want to set it to COMPLETE, we want to set it to the last routing (i.e. FINAL NDT, RECORDS REVIEW, FILE RT FILM PACKS)
		String lastPrev = "";

		try {
			json = gson.fromJson(toJson(content), CutChitRequestJson.class);
			xrefId = json.getXrefId();
			xrefSeq = json.getXrefSeq();
			cutChitRouting = json.getCutChitRouting();
			nextSequenceI = Integer.parseInt(xrefSeq) + 1;
			comment = json.getComment();
			processCode = json.getProcessCode();
			processDescription = json.getProcessDescription();
			deficiencyCode = json.getDeficiencyCode();
			deficiencyDescription = json.getDeficiencyDescription();
			userDept = json.getUserDept();
			userId = json.getUserId();
			userBadge = json.getUserBadge();
			processType = json.getProcessType();
			lastModified = json.getLastModified();
			lastPrev = json.getLastPrev();

			System.out.println("Executing CPJ Cut Chit");
			System.out.println(json.toString());

		} catch (Throwable e) {
		}

		if (json == null) {
			throw new BadRequestException("Form provided was improperly formatted.");
		}

		boolean isXrefUpToDate = PaperlessUtils.isXrefUpToDate(em, xrefId, lastModified);

		if (!isXrefUpToDate) {
			throw new OutOfSyncException("This xref is not in sync with the database, please refresh your page");
		}

		List<SignWithOqesRequestJson> signWithOqesAndFillersList = json.getSignaturesWithOqesAndFillers();

		// The below list will be used to store all the routings that were passed in as
		// being PREV'd. This list will be used
		// to validate and set the correct statuses in the Routings Summary
		// initialization.
		List<String> prevsListForRoutingsSummaryCheck = Lists.newArrayList();

		List<Long> attachmentsIDPrevList = Lists.newArrayList();

		System.out.println("CUT CHIT -> Number of PREVs " + signWithOqesAndFillersList.size());
		System.out.println("CUT CHIT -> XREF " + xrefId + " Sequence " + xrefSeq + " CC Open Routing " + cutChitRouting);

		String jointNumber = "";
		String hull = "";

		if (signWithOqesAndFillersList != null && signWithOqesAndFillersList.size() > 0) {
			if (signWithOqesAndFillersList.get(0) != null) {
				if (signWithOqesAndFillersList.get(0).getRoutingSignatureRecord() != null) {
					jointNumber = signWithOqesAndFillersList.get(0).getJointNumber();
					hull = signWithOqesAndFillersList.get(0).getHull();
				}
			}
		}

		handleAccessPermissions(processType);

		handleSignaturesAndOQES(signWithOqesAndFillersList, prevsListForRoutingsSummaryCheck, attachmentsIDPrevList);

		// Only initialize routings summary records on the new sequence if we have a
		// proper OPEN routing. If the UI passes in NOT ISSUED then
		// routings summary records should not be created until the user Initializes the
		// JOINT gain in the UI.
		if (!cutChitRouting.equals("NOT ISSUED")) {
			initRoutingSummary(xrefId, xrefSeq, processType, nextSequenceI, cutChitRouting,
					prevsListForRoutingsSummaryCheck);
		}

		// Cleanup method to recognize Prev attachments and update non prev records to
		// be KICKED
		updateAttachmentRecords(attachmentsIDPrevList, xrefId, userBadge);
		
		updateOverallDataRecord(xrefId, nextSequenceI, cutChitRouting, "O", lastPrev);

		insertOrUpdateOverallSeqDataTable(xrefId, xrefSeq, nextSequenceI, userId, processType, jointNumber, hull,
				cutChitRouting, new Timestamp(new Date().getTime()), processCode, processDescription, deficiencyCode,
				deficiencyDescription, comment, lastPrev);

		insertComment(comment, processCode, processDescription, deficiencyCode, deficiencyDescription, xrefId,
				nextSequenceI, userId, userBadge, userDept, new Timestamp(new Date().getTime()));

		em.getEntityManagerFactory().getCache().evictAll();

		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);
	}

	private void handleAccessPermissions(String processType) {
		boolean isSuperUser = checkForSuperUser(processType);

		if (isSuperUser == false) {
			// query authorization table and get list of appropriate user roles

			Query authQuery = em.createQuery(
					"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.processType = :arg2");

			authQuery.setParameter("arg1", "CUT CHIT");
			authQuery.setParameter("arg2", processType);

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
				throw new UserAuthException("User does not have permissions to perform a cut chit");
			}
		}
	}

	private void handleSignaturesAndOQES(List<SignWithOqesRequestJson> signWithOqesAndFillersList,
			List<String> prevsListForRoutingsSummaryCheck, List<Long> attachmentsIDPrevList) {
		for (SignWithOqesRequestJson signWithOqesAndFillers : signWithOqesAndFillersList) {

			String condition = signWithOqesAndFillers.getCondition();
			long signatureId = signWithOqesAndFillers.getOriginalSignatureId();
			RoutingSignatureJson routingSignature = signWithOqesAndFillers.getRoutingSignatureRecord();
			List<SignatureOQESJson> oqeCollections = signWithOqesAndFillers.getOqeCollections();
			String signType = routingSignature.getSignType();
			String routingType = routingSignature.getRoutingType();
			String userName = routingSignature.getUsername();
			String badge = routingSignature.getBadge();
			String xrefSequence = routingSignature.getXrefSeq();
			Integer nextSequence = Integer.parseInt(xrefSequence) + 1;

			prevsListForRoutingsSummaryCheck.add(routingType);

			JsonElement routingSignatureElement = Chason.convert(routingSignature);
			RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);

			Timestamp dateTime = new Timestamp(new Date().getTime());

			if (signType != null && signType.equals("K")) {
				routingSignatureJpa.setPending("P");
			}

			routingSignatureJpa.setDateTime(dateTime);

			// Use routing signatures table sequence nextVal method to get the latest unique
			// id.
			long newSignatureId = routingSignatureJpa.getNextValue(em);
			routingSignatureJpa.setId(newSignatureId);

			// Set the change number to be the same as the original signature so that they
			// are grouped together
			BigDecimal changeNumber = getChangeNumberFromOriginalSignature(signatureId);

			routingSignatureJpa.setChangeNumber(changeNumber);

			routingSignatureJpa.setAdminSignType(CUT_CHIT);

			// If the next sequence number is less than it needs to be padded with a leading
			// zero to match with ERS sequence number pattern
			if (nextSequence < 10) {
				DecimalFormat df = new DecimalFormat("00");
				String paddedNextSequence = df.format(nextSequence);
				routingSignatureJpa.setXrefSeq(paddedNextSequence);

			} else {
				routingSignatureJpa.setXrefSeq(nextSequence.toString());
			}

//			setKickedFlagOnOriginalSignature(signType, signatureId, dateTime);

			em.persist(routingSignatureJpa);

			// The children table foreign key constraints to signatures table might not
			// recognized unless we explicitly call flush to insert the record into table.
			// This does not mean that the transaction will commit so if anything fails
			// within the transaction everything will still gracefully roll back.
			em.flush();

			if (oqeCollections != null && oqeCollections.size() > 0) {
				for (SignatureOQESJson oqes : oqeCollections) {
					JsonElement oqesElement = Chason.convert(oqes);
					SignatureOQES oqesJpa = Chason.convert(em, SignatureOQES.class, oqesElement);

					if (oqesJpa.getOqeType() != null && oqesJpa.getOqeType().equals("ATTACHMENT_COLLECTION")) {

						// Attachment OQE record found and Attachment ID will be added to prev's list
						// for processing later in attachments cleanup method.
						attachmentsIDPrevList.add(oqesJpa.getId().getAttachmentId());
					}

					oqesJpa.getId().setSignatureId(newSignatureId);
					em.persist(oqesJpa);
				}
			}

		}
	}

	private void updateAttachmentRecords(List<Long> attachmentsIDPrevList, String xrefId, String badge) {

		Query attachmentsQuery = em.createQuery("select a from Attachment a where a.id.xrefId = :arg1 and a.routingType != null");

		attachmentsQuery.setParameter("arg1", xrefId);

		List<Attachment> attachmentsList = attachmentsQuery.getResultList();

		if (attachmentsList != null && !attachmentsList.isEmpty()) {

			for (Attachment a : attachmentsList) {

				if (attachmentsIDPrevList.contains(a.getId().getAttachmentId())) {
					a.setModifiedBadge(badge);
					a.setModifiedComment("See Signatures for history. (CC Prev)");
					a.setModifiedTime(new Timestamp(new Date().getTime()));
				} else {
					a.setStatus("KICKED");
					a.setModifiedBadge(badge);
					a.setModifiedComment("See Signatures for history. (CC Kick)");
					a.setModifiedTime(new Timestamp(new Date().getTime()));
					System.out.println("Attachment CC Kicking " + a.getAttachmentFilename());
				}
			}
		}
	}

	private void insertComment(String comment, String processCode, String processDescription, String deficiencyCode,
			String deficiencyDescription, String xref, Integer nextSequenceI, String userId, String badge, String dept,
			Timestamp dateTime) {
		Comment commentRecord = new Comment();
		CommentPK pk = new CommentPK();
		String paddedNextSequence = nextSequenceI.toString();

		// If the next sequence number is less than it needs to be padded with a leading
		// zero to match with ERS sequence number pattern
		if (nextSequenceI < 10) {
			DecimalFormat df = new DecimalFormat("00");
			paddedNextSequence = df.format(nextSequenceI);
		}
		pk.setXrefId(xref);
		pk.setXrefSeq(paddedNextSequence);
		pk.setCreatedTime(dateTime);

		commentRecord.setId(pk);
		commentRecord.setBadge(badge);
		commentRecord.setComments(comment);
		commentRecord.setProcessCode(processCode);
		commentRecord.setProcessDescription(processDescription);
		commentRecord.setDeficiencyCode(deficiencyCode);
		commentRecord.setDeficiencyDescription(deficiencyDescription);
		commentRecord.setUsername(userId);
		commentRecord.setDepartment(dept);
		commentRecord.setCommentType("CC");

		em.persist(commentRecord);
	}

	private void insertOrUpdateOverallSeqDataTable(String xref, String sequence, Integer nextSequenceI, String username,
			String processType, String jointNumber, String hull, String nextRouting, Timestamp dateTime,
			String processCode, String processDescription, String deficiencyCode, String deficiencyDescription,
			String comment, String lastPrev) {
		Query queryForXref = em
				.createQuery("select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		queryForXref.setParameter("arg1", xref);
		queryForXref.setParameter("arg2", sequence);

		List<OverallXrefSeqData> overallDataList = queryForXref.getResultList();

		OverallXrefSeqData existingRecord = null;

		OverallXrefSeqData overallSeqDataJpa = new OverallXrefSeqData();

		OverallXrefSeqDataPK overallSeqDataPK = new OverallXrefSeqDataPK();

		String paddedNextSequence = nextSequenceI.toString();

		// If the next sequence number is less than it needs to be padded with a leading
		// zero to match with ERS sequence number pattern
		if (nextSequenceI < 10) {
			DecimalFormat df = new DecimalFormat("00");
			paddedNextSequence = df.format(nextSequenceI);
		}

		if (nextRouting != null && nextRouting.equals("NOT ISSUED")) {
			existingRecord = overallDataList.get(0);

			if (existingRecord != null) {
				existingRecord.setDeficiencyCode(deficiencyCode);
				existingRecord.setDeficiencyDescription(deficiencyDescription);
				existingRecord.setOtherDescription(comment);
				existingRecord.setProcessCode(processCode);
				existingRecord.setProcessDescription(processDescription);
				existingRecord.setEventType("CC");
				existingRecord.setLastModifiedUser(username);
				existingRecord.setModifiedTime(dateTime);

				em.merge(existingRecord);
			}
		} else {
			overallSeqDataPK.setXrefId(xref);
			overallSeqDataPK.setXrefSeq(paddedNextSequence);

			overallSeqDataJpa.setId(overallSeqDataPK);
			overallSeqDataJpa.setCreatedTime(dateTime);
			overallSeqDataJpa.setDeficiencyCode(null);
			overallSeqDataJpa.setDeficiencyDescription(null);
			overallSeqDataJpa.setEventType("CC");
			overallSeqDataJpa.setHull(hull);
			overallSeqDataJpa.setIssuedTime(dateTime);
			overallSeqDataJpa.setJointNo(jointNumber);
			overallSeqDataJpa.setLastModifiedUser(username);
			overallSeqDataJpa.setModifiedTime(dateTime);
			overallSeqDataJpa.setOtherDescription(null);
			overallSeqDataJpa.setProcessCode(null);
			overallSeqDataJpa.setProcessDescription(null);
			overallSeqDataJpa.setProcessType(processType);
			overallSeqDataJpa.setCreatedTime(dateTime);
			overallSeqDataJpa.setIssuedTime(dateTime);
			
			if(nextRouting != null && nextRouting.equals("COMPLETE")) {
				overallSeqDataJpa.setCurrentRouting(lastPrev);
				overallSeqDataJpa.setStatus("S");
			}
			else {
				overallSeqDataJpa.setCurrentRouting(nextRouting);
				overallSeqDataJpa.setStatus("O");
			}

			// update the old record, and insert a new one
			if (overallDataList.size() > 0) {
				existingRecord = overallDataList.get(0);

				if (existingRecord != null) {
					existingRecord.setDeficiencyCode(deficiencyCode);
					existingRecord.setDeficiencyDescription(deficiencyDescription);
					existingRecord.setOtherDescription(comment);
					existingRecord.setProcessCode(processCode);
					existingRecord.setProcessDescription(processDescription);
					existingRecord.setEventType("CC");
					existingRecord.setLastModifiedUser(username);
					existingRecord.setModifiedTime(dateTime);

					em.merge(existingRecord);
				}
				em.persist(overallSeqDataJpa);
			}
			// if the xref does not yet exist, we need to insert it into the table
			else {
				em.persist(overallSeqDataJpa);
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

	public void updateOverallDataRecord(String xrefId, Integer nextSequenceI, String cutChitRouting, String status, String lastPrev) {

		String paddedNextSequence = nextSequenceI.toString();

		// If the next sequence number is less than it needs to be padded with a leading
		// zero to match with ERS sequence number pattern
		if (nextSequenceI < 10) {
			DecimalFormat df = new DecimalFormat("00");
			paddedNextSequence = df.format(nextSequenceI);
		}

		
		
		try {

			Query query = em.createQuery(GET_OVERALL_DATA_QUERY);
			query.setParameter("arg1", xrefId);
			List<OverallData> overallDataRecords = query.getResultList();

			// For a given XREF there should only exist ONE record in this table. For Cut
			// Chit we will update this record.
			for (OverallData overallDataRecord : overallDataRecords) {

				overallDataRecord.setCurrentXrefSeq(paddedNextSequence);
				
				if(cutChitRouting != null && cutChitRouting.equals("COMPLETE")) {
					overallDataRecord.setCurrentRouting(lastPrev);
					overallDataRecord.setStatus("S");
				}
				else {
					overallDataRecord.setCurrentRouting(cutChitRouting);
					overallDataRecord.setStatus(status);
				}

				em.persist(overallDataRecord);
			}

		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			System.out.println("Output:" + output);
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}

	public void initRoutingSummary(String xrefId, String xrefSeq, String processType, Integer nextSequenceI,
			String cutChitRouting, List<String> prevsListForRoutingsSummaryCheck) {

		System.out.println("\n\n\t *** Cut Chit Init Routings Summary Records Start.");
		System.out.println("\tPrevs " + prevsListForRoutingsSummaryCheck.toString());
		System.out.println("\tCurrent Sequence: " + xrefSeq);

		String paddedNextSequence = nextSequenceI.toString();

		// If the next sequence number is less than it needs to be padded with a leading
		// zero to match with ERS sequence number pattern
		if (nextSequenceI < 10) {
			DecimalFormat df = new DecimalFormat("00");
			paddedNextSequence = df.format(nextSequenceI);
		}

		JsonElement json = null;

		try {
			// Query the Routing Table to get all available routings that are required to be
			// created for this
			// Joint during initialization.
			Query query = em.createQuery(ROUTINGS_QUERY);

			query.setParameter("arg1", processType); // We only want to get the routings for this type of joint.
			// e.g.
			List<Routing> routingTypes = query.getResultList();

			for (Routing routingType : routingTypes) {

				String currentRoutingFlag = "N"; // Defaulted to No

				if (cutChitRouting.equals(routingType.getId().getRoutingType())) {
					currentRoutingFlag = "Y"; // Set this Routing to be current routing type if being initialize and
												// coming from State Transition table.
				}

				RoutingsSummaryPK recordPK = new RoutingsSummaryPK();
				RoutingsSummary record = new RoutingsSummary();

				BigDecimal displayOrder = routingType.getRoutingOrder();

				String routing = routingType.getId().getRoutingType();

				// Set the PK data for this record
				recordPK.setXrefId(xrefId);
				recordPK.setXrefSeq(paddedNextSequence);
				recordPK.setProcessType(processType);
				recordPK.setRoutingType(routing); // Very important part that sets all the
													// available
													// routing types for this type of joint
				record.setId(recordPK);

				// Set additional data for routing summary record, can be updated through update
				// service
				if (prevsListForRoutingsSummaryCheck.contains(routing)) {
					record.setStatus("P"); // If this routing was PREV'd by the user then we need to set status to P for
											// new sequence.
					record.setActivated("Y");

				} else if (cutChitRouting.equals(routingType.getId().getRoutingType())) {
					record.setActivated("Y");
					record.setStatus("O");
				} else {
					record.setStatus("O");
				}

				record.setCurrentRouting(currentRoutingFlag);
				record.setDisplayOrder(displayOrder);
				record.setDetails(routingType.getDisplayName());
				record.setCreationDate(new Timestamp(new Date().getTime()));
				record.setHull("");

				// For P2 Joints on Cut Chit the below five routings are defined as initially
				// optional. Do
				// not activate them until they become routings based on user oqe entries and
				// state transition
				if (routing.equalsIgnoreCase("GRADE A") || routing.equalsIgnoreCase("BUDDY CHECK")
						|| routing.equalsIgnoreCase("ROOT UNSAT CORRECTED")
						|| routing.equalsIgnoreCase("UNSAT CORRECTED")) {
				} else if (prevsListForRoutingsSummaryCheck.size() > 0 && routing.equalsIgnoreCase("REFIT")
						&& xrefSeq.equalsIgnoreCase("01")) { // Special Case only off Seq 01. If routing is prev'd past
																// REFIT then we do not open or activate REFIT
					record.setActivated("N");
				} else {
					record.setActivated("Y");
				}

				em.persist(record);
			}

			em.flush();

			// To remove all instances of a particular entity class, including subclasses,
			// completely clear the cache.
			em.getEntityManagerFactory().getCache().evictAll();

			SimpleResponse response = createResponse("Routngs Summary Results!");
			setOutput(response);

		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			System.out.println("Output:" + output);
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}

	private String determineNextRoutingAndUpdateTables(String xrefId, String xrefSeq, String processType,
			String jointNumber, String hull) {
		String nextRouting = "";
		RoutingSignature lastGoodSign = null;

		Query kickQuery = em.createQuery(
				"Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.signType = 'K' and a.pending = 'P' order by a.changeNumber, a.routingType, a.dateTime");

		kickQuery.setParameter("arg1", xrefId);
		kickQuery.setParameter("arg2", xrefSeq);

		List<RoutingSignature> kickResultList = kickQuery.getResultList();

		for (RoutingSignature pendingK : kickResultList) {
			nextRouting = pendingK.getRoutingType();
			lastGoodSign = pendingK;
			break;
		}

		// If there were no pending kicks, then we need to look for the last good
		// signature
		if (nextRouting.equals("")) {
			// QUERY TO GET LIST IN SORTED ORDER

			// NEED TO MAKE SURE THAT IT DOES NOT GET SIGNATURES WITH SOMETHING IN THE
			// "KICKED" COLUMN OR ANY "K" signs
			Query query = em.createQuery(
					"Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.kicked = null and a.signType != 'K' order by a.changeNumber, a.routingType, a.dateTime");

			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);

			List<RoutingSignature> resultList = query.getResultList();

			// Loop through until you find a good sign (partial(Z), sign(S), or prev(P), not
			// kick)
			for (RoutingSignature sig : resultList) {
				if (sig.getSignType() != null && (sig.getSignType().equals("S") || sig.getSignType().equals("Z")
						|| sig.getSignType().equals("P"))) {
					lastGoodSign = sig;
				}
			}

			// After loop, if the last good signature is a partial, then return that routing
			if (lastGoodSign.getSignType().equals("Z")) {
				nextRouting = lastGoodSign.getRoutingType();
			}
			// If it is a sign or prev then need to figure out what next routing is (not
			// sure where to get the CONDITION here for transitioning)
			// Query State transition OR oqe table to see what conditional oqes apply, then
			// call getNextRouting
			if (lastGoodSign.getSignType().equals("S") || lastGoodSign.getSignType().equals("P")) {
				String condition = checkForConditions(lastGoodSign);
				nextRouting = getNextRouting(lastGoodSign.getRoutingType(), processType, lastGoodSign.getSignType(),
						condition);
			}
		}

		if (!nextRouting.equals("")) {
			insertOrUpdateOverallDataTable(lastGoodSign.getXrefId(), lastGoodSign.getXrefSeq(),
					lastGoodSign.getUsername(), processType, lastGoodSign.getRoutingType(), jointNumber, hull,
					nextRouting, new Timestamp(new Date().getTime()));
			updateRoutingsSummaryTable(lastGoodSign.getXrefId(), lastGoodSign.getXrefSeq(), processType, nextRouting,
					lastGoodSign.getSignType());
		}

		return nextRouting;
	}

	private String checkForConditions(RoutingSignature signature) {
		String oqeName = "";
		String conditionValue = "";
		String conditionName = "";
		boolean routingTypeHasCondition = false;

		long id = signature.getId();
		// String idString = Long.toString(id);
		String routingType = signature.getRoutingType();

		Query conditionQuery = em.createQuery("Select a from RoutingTypeOqe a where a.id.routingType = :arg1");
		conditionQuery.setParameter("arg1", routingType);

		List<RoutingTypeOqe> resultList = conditionQuery.getResultList();

		for (RoutingTypeOqe result : resultList) {
			if (result.getCondition() != null && !result.getCondition().equals("NONE")) {
				routingTypeHasCondition = true;
				oqeName = result.getId().getOqe();
				conditionName = result.getCondition();
			}
		}

		if (routingTypeHasCondition) {
			Query oqeQuery = em.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
			oqeQuery.setParameter("arg1", id);

			List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

			for (SignatureOQES oqe : resultListOqe) {
				if (oqe.getName().equals(oqeName)) {
					conditionValue = oqe.getValue();
				}
			}
		}

		if (conditionValue.equals("YES")) {
			return conditionName;
		} else {
			return "NONE";
		}
	}

	private String getNextRouting(String routingType, String processType, String signType, String condition) {

		Query queryId = em.createQuery(
				"select a.id.nextRoutingType from StateTransition a where a.id.currentRoutingType = :arg1 and a.id.processType = :arg2"
						+ " and a.action = :arg3 and a.condition = :arg4");

		queryId.setParameter("arg1", routingType);
		queryId.setParameter("arg2", processType);
		queryId.setParameter("arg3", signType);
		queryId.setParameter("arg4", condition);

		// Need to get a "List" when you get the query results, however this should
		// always just be one record.
		List<String> nextRoutingList = queryId.getResultList();

		String nextRouting = "";

		if (nextRoutingList != null && nextRoutingList.size() > 0) {
			nextRouting = nextRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find next routing/state in the state transition table");
		}

		return nextRouting;
	}

	private void clearOldPendings(String xref) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.xrefId = :arg1");

		queryId.setParameter("arg1", xref);

		List<RoutingSignature> signatureList = queryId.getResultList();

		for (RoutingSignature sig : signatureList) {
			if (sig.getPending() != null && sig.getPending() != "") {
				sig.setPending(null);
				em.merge(sig);
			}
		}

	}

	private void clearRoutingPendingFlag(String xref, String routingType, long signatureId) {
		Query queryId = em.createQuery(
				"select a from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.id = :arg3");

		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", routingType);
		queryId.setParameter("arg3", signatureId);

		List<RoutingSignature> signatureList = queryId.getResultList();

		System.out
				.println("Clear Pending Flag on " + xref + " Routing Type " + routingType + " Sign ID " + signatureId);

		for (RoutingSignature sig : signatureList) {
//			System.out.println("Clear Pending Flag on " + sig.getCorrectiveSignerId() + " Routing Type " + sig.getRoutingType());
			if (sig.getPending() != null && sig.getPending() != "") {
				sig.setPending(null);
				em.merge(sig);
			}
		}

	}

	private void setKickedFlagOnOriginalSignature(String signType, long signatureId, Timestamp dateTime) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.id = :arg1");

		queryId.setParameter("arg1", signatureId);

		List<RoutingSignature> signatureList = queryId.getResultList();

		RoutingSignature signature = signatureList.get(0);

		signature.setKicked(signType);
		signature.setModifiedTime(dateTime);
		signature.setAdminSignType("Editorial");

		em.merge(signature);
	}

	private BigDecimal getChangeNumberFromOriginalSignature(long signatureId) {
		Query queryId = em.createQuery("select a.changeNumber from RoutingSignature a where a.id = :arg1");

		queryId.setParameter("arg1", signatureId);

		List requiredRoutings = queryId.getResultList();

		BigDecimal changeNumber = (BigDecimal) requiredRoutings.get(0);

		return changeNumber;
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

		overallDataJpa.setStatus("O");
		overallDataJpa.setCurrentRouting(nextRouting);

		// if the xref already exists in the table, we need to update the record
		if (overallDataList.size() > 0) {
			em.merge(overallDataJpa);
		}
		// if the xref does not yet exist, we need to insert it into the table
		else {
			em.persist(overallDataJpa);
		}
	}

	private void updateRoutingsSummaryTable(String xref, String sequence, String processType, String routingType,
			String signType) {

		// GET all of the routing summary records and set current routing to N
		Query queryForAllRoutings = em.createQuery(
				"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3");

		queryForAllRoutings.setParameter("arg1", xref);
		queryForAllRoutings.setParameter("arg2", sequence);
		queryForAllRoutings.setParameter("arg3", processType);

		List<RoutingsSummary> allRoutingsList = queryForAllRoutings.getResultList();

		for (RoutingsSummary routing : allRoutingsList) {
			if (routing.getCurrentRouting() != null && !routing.getCurrentRouting().equals("N")) {
				routing.setCurrentRouting("N");
				em.merge(routing);
			}
		}

		// Then GET the specific record for the first kicked routing and set the current
		// routing to Y
		Query queryForRouting = em.createQuery(
				"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

		queryForRouting.setParameter("arg1", xref);
		queryForRouting.setParameter("arg2", sequence);
		queryForRouting.setParameter("arg3", processType);
		queryForRouting.setParameter("arg4", routingType);

		List<RoutingsSummary> currentRoutingList = queryForRouting.getResultList();

		RoutingsSummary currentRouting;

		if (currentRoutingList != null) {
			currentRouting = currentRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find record for xref in routing summary table");
		}

		currentRouting.setStatus("O");

		currentRouting.setCurrentRouting("Y");

		em.merge(currentRouting);

	}

	private void updateStatusRoutingsSummary(String xref, String sequence, String processType, String routingType,
			String signType) {

		// Then GET the specific record for this routing and set status to S
		// THIS IS FOR A SPECIAL CASE WHERE MORE THAN ONE ADMIN UPDATE WAS DONE, we do
		// not want to leave an O routing from the last admin update as O.
		Query queryForRouting = em.createQuery(
				"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

		queryForRouting.setParameter("arg1", xref);
		queryForRouting.setParameter("arg2", sequence);
		queryForRouting.setParameter("arg3", processType);
		queryForRouting.setParameter("arg4", routingType);

		List<RoutingsSummary> currentRoutingList = queryForRouting.getResultList();

		RoutingsSummary currentRouting;

		if (currentRoutingList != null) {
			currentRouting = currentRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find record for xref in routing summary table");
		}

		if (signType != null && signType.equals("K")) {
			currentRouting.setStatus("O");
		} else {
			currentRouting.setStatus("S");
		}

		em.merge(currentRouting);
	}

	private SimpleResponse createResponse(String results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}
}
