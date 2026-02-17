package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AdminUpdateReworkRequestJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.routings.OptionalP1;
import com.gdeb.pplscpj.backend.routings.OptionalP2;
import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.db.model.Comment;
import com.gdeb.pplscpj.db.model.CommentPK;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.PaperlessUtils;
import com.gdeb.pplscpj.util.RoutingSignatureWithRoutingNumber;
import com.gdeb.pplscpj.util.UserAuthException;
import com.google.common.collect.Lists;
import com.google.gson.JsonElement;

public class AdminUpdateReworkTransaction extends Transaction {

	private byte[] content;
	private String output;

	public AdminUpdateReworkTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {

		AdminUpdateReworkRequestJson json = null;

		boolean foundFirstKick = false;
		boolean foundOpen = false; // For special WELD INT OR FINAL case where you can open a routing instead of
									// kicking it

		SignWithOqesRequestJson openRouting = null;
		long openSignatureId = 0;

		String nextRouting = "";

		try {
			json = gson.fromJson(toJson(content), AdminUpdateReworkRequestJson.class);
		} catch (Throwable e) {
		}
		if (json == null) {
			throw new BadRequestException("Form provided was improperly formatted.");
		}

		List<SignWithOqesRequestJson> signWithOqesAndFillersList = json.getSignaturesWithOqesAndFillers();
		String comment = json.getComment();
		String processCode = json.getProcessCode();
		String processDescription = json.getProcessDescription();
		String deficiencyCode = json.getDeficiencyCode();
		String deficiencyDescription = json.getDeficiencyDescription();
		String userDept = json.getUserDept();
		String userId = json.getUserId();
		String userBadge = json.getUserBadge();
		String previousSeq = json.getPreviousSeq();
		String openRecordForPrevs = json.getOpenRecordForPrevs();
		String lastModified = json.getLastModified();
		//If we passed in "COMPLETE" as the openRecordForPrevs, we want to make sure we are setting the overall data tables value correctly, we do not want to set it to COMPLETE, we want to set it to the last routing (i.e. FINAL NDT, RECORDS REVIEW, FILE RT FILM PACKS)
		String lastPrev = json.getLastPrev();

		String xref = "";
		String seq = "";
		String processType = "";
		String jointNumber = "";
		String hull = "";

		if (signWithOqesAndFillersList != null) {
			if (signWithOqesAndFillersList.get(0) != null) {
				if (signWithOqesAndFillersList.get(0).getRoutingSignatureRecord() != null) {
					xref = signWithOqesAndFillersList.get(0).getRoutingSignatureRecord().getXrefId();
					seq = signWithOqesAndFillersList.get(0).getRoutingSignatureRecord().getXrefSeq();
					// incase this record is from the last sequence, we need to make sure we update
					// the seq to the current one
					if (seq != null && seq.equals(previousSeq)) {
						Integer currentSeq = Integer.parseInt(previousSeq) + 1;
						if (currentSeq < 10) {
							seq = "0" + currentSeq.toString();
						} else {
							seq = currentSeq.toString();
						}
					}
					System.out.println("SEQ: " + seq);
					processType = signWithOqesAndFillersList.get(0).getProcessType();
					jointNumber = signWithOqesAndFillersList.get(0).getJointNumber();
					hull = signWithOqesAndFillersList.get(0).getHull();
				}
			}
		}

		boolean isXrefUpToDate = PaperlessUtils.isXrefUpToDate(em, xref, lastModified);

		if (!isXrefUpToDate) {
			throw new OutOfSyncException("This xref is not in sync with the database, please refresh your page");
		}

		boolean isSuperUser = checkForSuperUser(processType);

		if (isSuperUser == false) {
			// query authorization table and get list of appropriate user roles

			Query authQuery = em.createQuery(
					"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.processType = :arg2");

			authQuery.setParameter("arg1", "REWORK");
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
				throw new UserAuthException("User does not have permissions to perform an admin update rework");
			}
		}

		for (SignWithOqesRequestJson signWithOqesAndFillers : signWithOqesAndFillersList) {

			boolean isFirstKick = false;

			String signatureProcessType = signWithOqesAndFillers.getProcessType();
			String signatureJointNumber = signWithOqesAndFillers.getJointNumber();
			String signatureHull = signWithOqesAndFillers.getHull();
			String condition = signWithOqesAndFillers.getCondition();
			long signatureId = signWithOqesAndFillers.getOriginalSignatureId();
			RoutingSignatureJson routingSignature = signWithOqesAndFillers.getRoutingSignatureRecord();
			List<SignatureOQESJson> oqeCollections = signWithOqesAndFillers.getOqeCollections();
			String signType = routingSignature.getSignType();
			String routingType = routingSignature.getRoutingType();
			String userName = routingSignature.getUsername();
			String badge = routingSignature.getBadge();
			BigDecimal subRoute = routingSignature.getSubRoute();

			String signatureSeq = routingSignature.getXrefSeq();

			if (signatureSeq != null && signatureSeq.equals(previousSeq)) {
				Integer currentSeq = Integer.parseInt(previousSeq) + 1;
				if (currentSeq < 10) {
					signatureSeq = "0" + currentSeq.toString();
				} else {
					signatureSeq = currentSeq.toString();
				}
			}

			routingSignature.setXrefSeq(signatureSeq);

			System.out.println("SEQUENCE: " + signatureSeq);
			System.out.println(routingType);

			if (signType != null && signType.equals("O")) {
				foundOpen = true;
				openRouting = signWithOqesAndFillers;
				openSignatureId = signatureId;
				continue;
			}

			if (signType != null && signType.equals("K") && foundFirstKick == false) {
				nextRouting = routingSignature.getRoutingType();
				foundFirstKick = true;
				isFirstKick = true;
				System.out.println("FOUND FIRST KICK");
			}

			JsonElement routingSignatureElement = Chason.convert(routingSignature);
			RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);

			Timestamp dateTime = new Timestamp(new Date().getTime());

			routingSignatureJpa.setDateTime(dateTime);

			// Use routing signatures table sequence nextVal method to get the latest unique
			// id.
			long newSignatureId = routingSignatureJpa.getNextValue(em);
			routingSignatureJpa.setId(newSignatureId);

			// Set the change number to be the same as the original signature so that they
			// are grouped together
			BigDecimal changeNumber = getChangeNumberFromOriginalSignature(signatureId);

			routingSignatureJpa.setChangeNumber(changeNumber);

			routingSignatureJpa.setAdminSignType("Rework");
			routingSignatureJpa.setSubRoute(subRoute);

			setKickedFlagOnOriginalSignature(signType, signatureId, dateTime);

			em.persist(routingSignatureJpa);

			// The children table foreign key constraints to signatures table might not
			// recognized unless we explicitly call flush to insert the record into table.
			// This does not mean that the transaction will commit so if anything fails
			// within the transaction everything will still gracefully roll back.
			em.flush();

//			for(SignatureOQESJson oqe : oqeCollections) {
//				JsonElement signatureOqeElement = Chason.convert(oqe);
//				SignatureOQES signatureOqeJpa = Chason.convert(em, SignatureOQES.class, signatureOqeElement);
//
//				signatureOqeJpa.getId().setSignatureId(newSignatureId);
//				em.persist(signatureOqeJpa);
//			}

			if (oqeCollections != null && oqeCollections.size() > 0) {
				System.out.println("Oqe collections size is " + oqeCollections.size());
				for (SignatureOQESJson oqes : oqeCollections) {
					JsonElement oqesElement = Chason.convert(oqes);
					SignatureOQES oqesJpa = Chason.convert(em, SignatureOQES.class, oqesElement);

					if (oqesJpa.getOqeType() != null && oqesJpa.getOqeType().equals("ATTACHMENT_COLLECTION")) {
						System.out.println(oqesJpa.getDisplayName());
						System.out.println(oqesJpa.getOqeType());
						System.out.println(oqesJpa.getId().getAttachmentId());
						updateAttachmentRecord(oqesJpa.getId().getAttachmentId(), signType, badge);
					}

					oqesJpa.getId().setSignatureId(newSignatureId);
					em.persist(oqesJpa);
				}
			}

			if (isFirstKick) {
				insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), signatureSeq,
						routingSignatureJpa.getUsername(), signatureProcessType, routingType, signatureJointNumber,
						signatureHull, nextRouting, lastPrev, routingSignatureJpa.getDateTime());
				insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(), signatureSeq,
						routingSignatureJpa.getUsername(), signatureProcessType, signatureJointNumber, signatureHull,
						nextRouting, lastPrev, routingSignatureJpa.getDateTime(), processCode, processDescription, deficiencyCode,
						deficiencyDescription, comment);

				if (signType != null && signType.equals("K")) {
					updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), signatureSeq, signatureProcessType,
							routingType, routingSignatureJpa.getSignType(), signWithOqesAndFillersList);
				}
			} else {
				updateStatusRoutingsSummary(routingSignatureJpa.getXrefId(), signatureSeq, signatureProcessType,
						routingType, routingSignatureJpa.getSignType());
			}

		}

		if (foundOpen) {
			RoutingSignatureJson openSignature = openRouting.getRoutingSignatureRecord();
			nextRouting = openSignature.getRoutingType();
			//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
			if (nextRouting != null && nextRouting.equals("WELD INTERMEDIATE OR FINAL LAYER")) {
				updateFinalLayerOQE(openSignatureId);
			}

			if (!nextRouting.equals("")) {
				insertOrUpdateOverallDataTable(openSignature.getXrefId(), openSignature.getXrefSeq(),
						openSignature.getUsername(), processType, openSignature.getRoutingType(), jointNumber, hull,
						nextRouting, lastPrev, new Timestamp(new Date().getTime()));
				insertOrUpdateOverallSeqDataTable(openSignature.getXrefId(), openSignature.getXrefSeq(),
						openSignature.getUsername(), processType, jointNumber, hull, nextRouting, lastPrev,
						new Timestamp(new Date().getTime()), processCode, processDescription, deficiencyCode,
						deficiencyDescription, comment);
				updateRoutingsSummaryTable(openSignature.getXrefId(), openSignature.getXrefSeq(), processType,
						nextRouting, openSignature.getSignType(), signWithOqesAndFillersList);
			}
		}

		// In this case, this was an admin updates with only prevs, need to determine
		// what the next routing is
		if (!foundFirstKick && !foundOpen) {
			nextRouting = openRecordForPrevs;
			insertOrUpdateOverallDataTable(xref, seq, userId, processType, "", jointNumber, hull, nextRouting, lastPrev,
					new Timestamp(new Date().getTime()));
			insertOrUpdateOverallSeqDataTable(xref, seq, userId, processType, jointNumber, hull, nextRouting, lastPrev,
					new Timestamp(new Date().getTime()), processCode, processDescription, deficiencyCode,
					deficiencyDescription, comment);
			updateRoutingsSummaryTable(xref, seq, processType, nextRouting, "P", signWithOqesAndFillersList);

			// determineNextRoutingAndUpdateTables(xref, seq, processType, jointNumber,
			// hull, previousSeq, signWithOqesAndFillersList, processCode,
			// processDescription, deficiencyCode, deficiencyDescription, comment);
			System.out.println("Next ROUTING is: " + nextRouting);
		}

		//PMO-1184 Drop 3 we no longer show the process/deficiency Code/deficiency Description on anything but structural and flex hose
		//In those cases there will be no comment to insert
		if(processType.contains("FLEXHOSE")) {
			insertComment(comment, processCode, processDescription, deficiencyCode, deficiencyDescription, xref, seq,
					userId, userBadge, userDept, new Timestamp(new Date().getTime()));
		}


		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();

//		deactivateAttachmentRecord();

		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);

	}

	private void updateAttachmentRecord(long attachmentID, String signType, String badge) {

		Query attachmentsQuery = em.createQuery("select a from Attachment a where a.id.attachmentId = :arg1");

		attachmentsQuery.setParameter("arg1", attachmentID);

		List<Attachment> attachmentsList = attachmentsQuery.getResultList();

		if (attachmentsList != null && !attachmentsList.isEmpty()) {

			for (Attachment a : attachmentsList) {

				if(signType.equals("P")) {
					a.setStatus("ACTIVE");
					a.setModifiedBadge(badge);
					a.setModifiedComment("See Signatures for history. (AUR Activated)");
				}
				else if(signType.equals("K")) {
					a.setStatus("KICKED");
					a.setModifiedBadge(badge);
					a.setModifiedComment("See Signatures for history. (AUR Kicked)");
				}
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
			String jointNumber, String hull, String nextRouting, String lastPrev, Timestamp dateTime, String processCode,
			String processDescription, String deficiencyCode, String deficiencyDescription, String comment) {
		Query queryForXref = em
				.createQuery("select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		queryForXref.setParameter("arg1", xref);
		queryForXref.setParameter("arg2", sequence);

		List<OverallXrefSeqData> overallDataList = queryForXref.getResultList();

		OverallXrefSeqData existingRecord = null;

		OverallXrefSeqData overallSeqDataJpa = new OverallXrefSeqData();

		OverallXrefSeqDataPK overallSeqDataPK = new OverallXrefSeqDataPK();

		overallSeqDataPK.setXrefId(xref);
		overallSeqDataPK.setXrefSeq(sequence);

		overallSeqDataJpa.setId(overallSeqDataPK);
		// overallSeqDataJpa.setCreatedTime(createdTime);//for intialize joint
		overallSeqDataJpa.setDeficiencyCode(deficiencyCode);
		overallSeqDataJpa.setDeficiencyDescription(deficiencyDescription);
		overallSeqDataJpa.setEventType("AUR");
		overallSeqDataJpa.setHull(hull);
		// overallSeqDataJpa.setIssuedTime(issuedTime);//for intialize joint
		overallSeqDataJpa.setJointNo(jointNumber);
		overallSeqDataJpa.setLastModifiedUser(username);
		overallSeqDataJpa.setModifiedTime(dateTime);
		overallSeqDataJpa.setOtherDescription(comment);
		overallSeqDataJpa.setProcessCode(processCode);
		overallSeqDataJpa.setProcessDescription(processDescription);
		overallSeqDataJpa.setProcessType(processType);
		
		if(nextRouting != null && nextRouting.equals("COMPLETE")) {
			overallSeqDataJpa.setStatus("S");
			overallSeqDataJpa.setCurrentRouting(lastPrev);
		}
		else {
			overallSeqDataJpa.setStatus("O");
			overallSeqDataJpa.setCurrentRouting(nextRouting);
		}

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

	private void insertComment(String comment, String processCode, String processDescription, String deficiencyCode,
			String deficiencyDescription, String xref, String seq, String userId, String badge, String dept,
			Timestamp dateTime) {
		Comment commentRecord = new Comment();
		CommentPK pk = new CommentPK();
		pk.setXrefId(xref);
		pk.setXrefSeq(seq);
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
		commentRecord.setCommentType("AUR");

		em.persist(commentRecord);
	}

	private void updateFinalLayerOQE(long signatureId) {
		Query oqeQuery = em.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");

		oqeQuery.setParameter("arg1", signatureId);

		List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

		// Since we are opening a new layer, we need to set the final layer to No so we
		// dont break playthrough logic
		// with admin update editorial
		for (SignatureOQES oqe : resultListOqe) {
			System.out.println("NAME:" + oqe.getName());
			System.out.println("VALUE:" + oqe.getValue());
			if (oqe.getName().equals("FINAL_LAYER")) {
				oqe.setValue("No");
				em.merge(oqe);
			}
		}
	}

	private BigDecimal getChangeNumberFromOriginalSignature(long signatureId) {
		Query queryId = em.createQuery("select a.changeNumber from RoutingSignature a where a.id = :arg1");

		queryId.setParameter("arg1", signatureId);

		List requiredRoutings = queryId.getResultList();

		BigDecimal changeNumber = (BigDecimal) requiredRoutings.get(0);

		return changeNumber;
	}

	private long getIdForOqe(String xref, String user) {
		Query queryId = em
				.createQuery("select max(a.id) from RoutingSignature a where a.xrefId = :arg1 and a.username = :arg2");

		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", user);

		List requiredRoutings = queryId.getResultList();

		long id = (long) requiredRoutings.get(0);

		return id;
	}

	private boolean isSigInList(RoutingSignatureJson sig, List<SignWithOqesRequestJson> listOfSigs) {

		for (SignWithOqesRequestJson sigFromList : listOfSigs) {
			if (sigFromList.getRoutingSignatureRecord().getChangeNumber() == sig.getChangeNumber()) {
				return true;
			}
		}

		return false;
	}

	private List<RoutingSignature> filterOutNonReworkKicksOnCurrentSequence(List<RoutingSignature> resultList) {
		List<RoutingSignature> filteredList = Lists.newArrayList();
		;

		// filter out any KICK routings that are missing the admin sign type
		for (RoutingSignature sig : resultList) {
			if (!(sig.getSignType().equals("K") && sig.getAdminSignType() == null)) {
				filteredList.add(sig);
			}
		}

		return filteredList;
	}

	private RoutingSignature convertBackToRoutingSignature(RoutingSignatureWithRoutingNumber routingSigNumber) {
		RoutingSignature signature = new RoutingSignature();

		signature.setId(routingSigNumber.getId());
		signature.setBadge(routingSigNumber.getBadge());
		signature.setComments(routingSigNumber.getComments());
		signature.setDateTime(routingSigNumber.getDateTime());
		signature.setRoutingType(routingSigNumber.getRoutingType());
		signature.setXrefSeq(routingSigNumber.getXrefSeq());
		signature.setSignType(routingSigNumber.getSignType());
		signature.setUsername(routingSigNumber.getUsername());
		signature.setXrefId(routingSigNumber.getXrefId());
		signature.setChangeNumber(routingSigNumber.getChangeNumber());
		signature.setModifiedTime(routingSigNumber.getModifiedTime());
		signature.setAdminSignType(routingSigNumber.getAdminSignType());
		signature.setPending(routingSigNumber.getPending());
		signature.setCorrectiveSignerId(routingSigNumber.getCorrectiveSignerId());
		signature.setCorrectiveSignerBadge(routingSigNumber.getCorrectiveSignerBadge());
		signature.setKicked(routingSigNumber.getKicked());
		signature.setSubRoute(routingSigNumber.getSubRoute());

		return signature;
	}

	private List<RoutingSignature> combineMissingRoutings(List<RoutingSignature> currentSeqResultList,
			List<RoutingSignature> prevSeqResultList) {
		List<RoutingSignature> tempList = Lists.newArrayList();

		for (RoutingSignature prevSig : prevSeqResultList) {
			String prevRoutingType = prevSig.getRoutingType();
			boolean alreadyExists = false;
			for (RoutingSignature currentSig : currentSeqResultList) {
				String currentRoutingType = currentSig.getRoutingType();
				if (prevRoutingType.equals(currentRoutingType)) {
					alreadyExists = true;
					break;
				}
			}
			if (alreadyExists == false) {
				tempList.add(prevSig);
			}
		}

		if (!tempList.isEmpty()) {
			currentSeqResultList.addAll(tempList);
		}

		return currentSeqResultList;
	}

	private List<RoutingSignature> filterDownToLastOfRoutingType(List<RoutingSignature> routingList) {
		List<RoutingSignature> filteredList = Lists.newArrayList();

		RoutingSignature previousRouting = null;
		for (int i = 0; i < routingList.size(); i++) {// RoutingSignatureJson routing : routingList) {
			// do this for the first in the list
			RoutingSignature routing = routingList.get(i);

			if (routingList.size() == 1) { // If there is only 1 in the list, just add it and continue (without this it
											// was getting skipped over)
				filteredList.add(routingList.get(0));
				continue;
			}

			if (i == 0) {
				previousRouting = routingList.get(0);
				continue;
			}

			// If the current routing = the previous, then we have not yet gotten to the
			// last in a routing type group
			if (routing.getRoutingType().equals(previousRouting.getRoutingType())// &&
																					// routing.getChangeNumber().equals(previousRouting.getChangeNumber())
					&& subRoutesMatch(routing, previousRouting)) {
				//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
				if (!routing.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")) {
					previousRouting = routing;
				} else if (routing.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")
						&& routing.getChangeNumber().equals(previousRouting.getChangeNumber())) {
					previousRouting = routing;
				} else if (routing.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")) {
					// Else, it is a new routing type, meaning we got to the last of a routing type
					// and we want to add that to the filtered list
					filteredList.add(previousRouting);
					previousRouting = routing;
				}
			} else {
				// Else, it is a new routing type, meaning we got to the last of a routing type
				// and we want to add that to the filtered list
				filteredList.add(previousRouting);
				previousRouting = routing;
			}

			// The last in this list will be the last of a change # group for a routing
			// because of the way the logic is, this had to be added or the last routing
			// would be skipped over
			if (i == routingList.size() - 1) {
				filteredList.add(routing);
			}
		}

		return filteredList;
	}

	private boolean subRoutesMatch(RoutingSignature currentSeq, RoutingSignature previousSeq) {

		if (currentSeq.getSubRoute() == null && previousSeq.getSubRoute() == null) {
			return true;
		} else if (currentSeq.getSubRoute() == null && previousSeq.getSubRoute() != null) {
			return false;
		} else if (currentSeq.getSubRoute() != null && previousSeq.getSubRoute() == null) {
			return false;
		} else if (currentSeq.getSubRoute().equals(previousSeq.getSubRoute())) {
			return true;
		} else {
			return false;
		}
	}

	private List<SignatureOQESJson> convertSignatureOQE(List<SignatureOQES> results) {
		List<SignatureOQESJson> sigOqe = new ArrayList<>();
		for (SignatureOQES signatureOQE : results) {
			sigOqe.add(new SignatureOQESJson(signatureOQE));
		}

		return sigOqe;
	}

	private String checkForConditions(RoutingSignatureJson signature) {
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

		// Special Scenario for WELD INT OR FINAL P2 Routing. We Still need to get the
		// Signature OQE records for the last good signature.
		// If one of the OQE records is FINAL_LAYER = YES then we go to FINAL NDT. Else
		// if there is no FINAL LAYER OQE record then the condition should
		// be set to FINAL_LAYER_NO in order to stay in the same routing as defined by
		// the state transition table.
		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
		else if (routingType.equalsIgnoreCase("WELD INTERMEDIATE OR FINAL LAYER")) {
			Query oqeQuery = em.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
			oqeQuery.setParameter("arg1", id);

			conditionName = "FINAL_LAYER_NO"; // Default

			List<SignatureOQES> resultListOqe = oqeQuery.getResultList();

			for (SignatureOQES oqe : resultListOqe) {
				if (oqe.getName().equals("FINAL_LAYER")) { // FINAL_LAYER OQE found for this signature indicating that
															// it can only be YES.
					conditionName = "FINAL_LAYER_YES";
				}
			}
		}

		System.out.println("ROUTING TYPE IS: " + routingType);
		System.out.println(id);
		System.out.println("CONDITION VALUE IS: " + conditionValue);
		System.out.println("CONDITION NAME IS: " + conditionName);

		if (conditionValue.equalsIgnoreCase("YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_YES")
				|| conditionName.equalsIgnoreCase("FINAL_LAYER_NO")) {
			System.out.println("Special Scenario Conditions: " + conditionName);
			return conditionName;
		} else {
			return "NONE";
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

		if (nextRoutingList != null && nextRoutingList.size() > 0) {
			nextRouting = nextRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find next routing/state in the state transition table");
		}

		return nextRouting;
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
		} else if (signType != null && signType.equals("P")) {
			currentRouting.setStatus("P");
		} else if (signType != null && signType.equals("S")) {
			currentRouting.setStatus("S");
		}

		em.merge(currentRouting);
	}

	private void updateRoutingsSummaryTable(String xref, String sequence, String processType, String routingType,
			String signType, List<SignWithOqesRequestJson> signWithOqesAndFillersList) {

		// GET all of the routing summary records and set current routing to N
		Query queryForAllRoutings = em.createQuery(
				"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3");

		queryForAllRoutings.setParameter("arg1", xref);
		queryForAllRoutings.setParameter("arg2", sequence);
		queryForAllRoutings.setParameter("arg3", processType);

		List<RoutingsSummary> allRoutingsList = queryForAllRoutings.getResultList();

		List<String> listOfRoutingsToDeactivate = Lists.newArrayList();

		List<String> listOfRoutingsToActivate = Lists.newArrayList();

		for (SignWithOqesRequestJson reworkListSignature : signWithOqesAndFillersList) {
			String reworkRoutingType = "";
			String reworkSignType = "";

			if (reworkListSignature.getRoutingSignatureRecord() != null) {
				if (reworkListSignature.getRoutingSignatureRecord().getRoutingType() != null) {
					reworkRoutingType = reworkListSignature.getRoutingSignatureRecord().getRoutingType();
				}
				if (reworkListSignature.getRoutingSignatureRecord().getSignType() != null) {
					reworkSignType = reworkListSignature.getRoutingSignatureRecord().getSignType();
				}
			}
			
			//Look at possible optional routings for P1 and P2 
			if((processType.equals("P1") && OptionalP1.includes(reworkRoutingType)) || (processType.equals("P2") && OptionalP2.includes(reworkRoutingType))) {

				if (reworkSignType.equals("K")) {
					listOfRoutingsToDeactivate.add(reworkRoutingType);
				}
				if (reworkSignType.equals("P")) {
					listOfRoutingsToActivate.add(reworkRoutingType);
				}
			}
		}

		for (RoutingsSummary routing : allRoutingsList) {

			String summaryRoutingType = "";

			if (routing.getId() != null) {
				if (routing.getId().getRoutingType() != null) {
					summaryRoutingType = routing.getId().getRoutingType();
				}
			}

			String routingTypeName = routing.getId().getRoutingType();

			System.out.println("Routing Summary Current Record: " + routingTypeName);

			if (listOfRoutingsToDeactivate.contains(summaryRoutingType.trim())) {
				System.out.println("Deactivating routing type " + summaryRoutingType + " in routings summary table");
				routing.setActivated("N");
			} else if (listOfRoutingsToActivate.contains(summaryRoutingType.trim())) {
				System.out.println("Activating routing type " + summaryRoutingType + " in routings summary table");
				routing.setActivated("Y");
			}

			// If one of the Optional Defined Routing for P2 then set to not activated
			if (routing.getCurrentRouting() != null && !routing.getCurrentRouting().equals("N")) {
				routing.setCurrentRouting("N");
				em.merge(routing);
			}
		}

		// if the routing type we got from state transition is complete, do not attempt to set it to Y, as it is not a true routing step
		if(routingType != null && !routingType.equals("COMPLETE")) {
			// Then GET the specific record for the routing we transition to and set the current
			// routing to Y
			Query queryForRouting = em.createQuery(
					"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");
	
			queryForRouting.setParameter("arg1", xref);
			queryForRouting.setParameter("arg2", sequence);
			queryForRouting.setParameter("arg3", processType);
			queryForRouting.setParameter("arg4", routingType);
	
			List<RoutingsSummary> currentRoutingList = queryForRouting.getResultList();
			
			System.out.println("TESTING AUR FINAL SIGN CHECK HERE");
			System.out.println(routingType);
	
			RoutingsSummary currentRouting;
	
			if (currentRoutingList != null) {
				currentRouting = currentRoutingList.get(0);
			} else {
				throw new BadRequestException("Unable to find record for xref in routing summary table");
			}
	
			currentRouting.setStatus("O");
	
			currentRouting.setCurrentRouting("Y");
	
			currentRouting.setActivated("Y");
	
			em.merge(currentRouting);
		}

	}

	private void setKickedFlagOnOriginalSignature(String signType, long signatureId, Timestamp dateTime) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.id = :arg1");

		queryId.setParameter("arg1", signatureId);

		List<RoutingSignature> signatureList = queryId.getResultList();

		RoutingSignature signature = signatureList.get(0);

		signature.setKicked("K"); //TODO this was being set to P sometimes in the new UI. For now forcing to "K" but should review why that was happening in the first place 
		signature.setModifiedTime(dateTime);
		signature.setAdminSignType("Rework");

		em.merge(signature);
	}

	private void insertOrUpdateOverallDataTable(String xref, String sequence, String username, String processType,
			String routingType, String jointNumber, String hull, String nextRouting, String lastPrev, Timestamp dateTime) {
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

		if(nextRouting != null && nextRouting.equals("COMPLETE")) {
			overallDataJpa.setStatus("S");
			overallDataJpa.setCurrentRouting(lastPrev);
		}
		else {
			overallDataJpa.setStatus("O");
			overallDataJpa.setCurrentRouting(nextRouting);
		}
		
		

		// if the xref already exists in the table, we need to update the record
		if (overallDataList.size() > 0) {
			em.merge(overallDataJpa);
		}
		// if the xref does not yet exist, we need to insert it into the table
		else {
			em.persist(overallDataJpa);
		}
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
