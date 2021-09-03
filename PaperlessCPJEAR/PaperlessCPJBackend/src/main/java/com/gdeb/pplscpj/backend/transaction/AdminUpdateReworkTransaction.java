package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AdminUpdateReworkRequestJson;
import com.gdeb.pplscpj.backend.json.FillerOqeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesAndFillersJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Comment;
import com.gdeb.pplscpj.db.model.CommentPK;
import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.gdeb.pplscpj.util.RoutingSignatureComparator;
import com.gdeb.pplscpj.util.RoutingSignatureWithRoutingNumber;
import com.gdeb.pplscpj.util.UserAuthException;
import com.google.common.collect.Lists;
import com.google.gson.JsonElement;

public class AdminUpdateReworkTransaction extends Transaction{

	private byte[] content;
	private String output;

	public AdminUpdateReworkTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}
	
	@Override
	public void execute() {
		
		boolean isSuperUser = checkForSuperUser();
		
		if(isSuperUser==false) {
			//query authorization table and get list of appropriate user roles
			
			Query authQuery = em.createQuery("Select a.rolesAllowed from Authorization a where a.id.action = :arg1");
			
			authQuery.setParameter("arg1", "REWORK");
			
			List<String> resultList = authQuery.getResultList();
			
			String[] userRoles = new String[0];
			String roles = "";
			
			if(resultList.size()>0) {
				roles = resultList.get(0);
				if(roles != null) {
					userRoles = roles.split(",");
				}
			}
			
			boolean doesUserHavePermission = false;
			for(String role : userRoles) {
				if(sc.isCallerInRole(role.trim())) {
					doesUserHavePermission = true;
					break;
				}
			}
			
			//checking for userID
			if(doesUserHavePermission == false) {
				for(String role : userRoles) {
					if(sc.getCallerPrincipal().getName()!=null && sc.getCallerPrincipal().getName().equals(role.trim())) {
						doesUserHavePermission = true;
						break;
					}
				}
			}
			
			if(doesUserHavePermission == false) {
				throw new UserAuthException("User does not have permissions to perform an admin update rework");
			}
		}
		
		AdminUpdateReworkRequestJson json = null;
		
		boolean foundFirstKick = false;
		boolean foundOpen = false; // For special WELD INT OR FINAL case where you can open a routing instead of kicking it
		
		SignWithOqesRequestJson openRouting = null;
		long openSignatureId = 0;
		
		String nextRouting = "";
		
		try {
		   json = gson.fromJson(toJson(content), AdminUpdateReworkRequestJson.class);
		} catch (Throwable e){
		}
		if(json == null){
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
		
		String xref = "";
		String seq = "";
		String processType = "";
		String jointNumber = "";
		String hull = "";
		
		if(signWithOqesAndFillersList !=null) {
			if(signWithOqesAndFillersList.get(0) != null) {
				if(signWithOqesAndFillersList.get(0).getRoutingSignatureRecord() !=null) {
					xref = signWithOqesAndFillersList.get(0).getRoutingSignatureRecord().getXrefId();
					seq = signWithOqesAndFillersList.get(0).getRoutingSignatureRecord().getXrefSeq();
					//incase this record is from the last sequence, we need to make sure we update the seq to the current one
					if(seq !=null && seq.equals(previousSeq)) {
						Integer currentSeq = Integer.parseInt(previousSeq) + 1;
						if(currentSeq<10) {
							seq = "0" + currentSeq.toString();
						}
						else {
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
		
		
		for(SignWithOqesRequestJson signWithOqesAndFillers : signWithOqesAndFillersList) {
			
			
			boolean isFirstKick = false;
			
			String signatureProcessType = signWithOqesAndFillers.getProcessType();
			String signatureJointNumber = signWithOqesAndFillers.getJointNumber();
			String signatureHull = signWithOqesAndFillers.getHull();
			String condition = signWithOqesAndFillers.getCondition();
			long signatureId = signWithOqesAndFillers.getOriginalSignatureId();
			RoutingSignatureJson routingSignature = signWithOqesAndFillers.getRoutingSignatureRecord();
			List<SignatureOqeJson> oqeList = signWithOqesAndFillers.getRoutingOqeList();
			List<FillerOqeJson> fillerList = signWithOqesAndFillers.getFillerOqeList();
			String signType = routingSignature.getSignType();
			String routingType = routingSignature.getRoutingType();
			String userName = routingSignature.getUsername();
			String badge = routingSignature.getBadge();
			BigDecimal subRoute = routingSignature.getSubRoute();
			
			String signatureSeq = routingSignature.getXrefSeq();
			
			if(signatureSeq !=null && signatureSeq.equals(previousSeq)) {
				Integer currentSeq = Integer.parseInt(previousSeq) + 1;
				if(currentSeq<10) {
					signatureSeq = "0" + currentSeq.toString();
				}
				else {
					signatureSeq = currentSeq.toString();
				}
			}
			
			routingSignature.setXrefSeq(signatureSeq);
			
			System.out.println("SEQUENCE: " + signatureSeq);
			System.out.println(routingType);
			
			if(signType != null && signType.equals("O")) {
				foundOpen = true;
				openRouting = signWithOqesAndFillers;
				openSignatureId = signatureId;
				continue;
			}
			
			if(signType != null && signType.equals("K") && foundFirstKick == false) {
				nextRouting = routingSignature.getRoutingType();
				foundFirstKick = true;
				isFirstKick = true;
				System.out.println("FOUND FIRST KICK");
			}

			JsonElement routingSignatureElement = Chason.convert(routingSignature);
			RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);
			
			Timestamp dateTime = new Timestamp(new Date().getTime());
			
			routingSignatureJpa.setDateTime(dateTime);

			//Use routing signatures table sequence nextVal method to get the latest unique id.
			long newSignatureId = routingSignatureJpa.getNextValue(em);
			routingSignatureJpa.setId(newSignatureId);
			
			// Set the change number to be the same as the original signature so that they are grouped together
			BigDecimal changeNumber = getChangeNumberFromOriginalSignature(signatureId);
			
			routingSignatureJpa.setChangeNumber(changeNumber);
			
			routingSignatureJpa.setAdminSignType("Rework");
			routingSignatureJpa.setSubRoute(subRoute);
			
			setKickedFlagOnOriginalSignature(signType, signatureId, dateTime);
			
			em.persist(routingSignatureJpa);
			
			//The children table foreign key constraints to signatures table might not recognized unless we explicitly call flush to insert the record into table.  
			//  This does not mean that the transaction will commit so if anything fails within the transaction everything will still gracefully roll back.
			em.flush();
			
			for(SignatureOqeJson oqe : oqeList) {
				JsonElement signatureOqeElement = Chason.convert(oqe);
				SignatureOqe signatureOqeJpa = Chason.convert(em, SignatureOqe.class, signatureOqeElement);

				signatureOqeJpa.getId().setSignatureId(newSignatureId);
				em.persist(signatureOqeJpa);
			}
			
			if(fillerList != null && fillerList.size()>0) {
				for(FillerOqeJson filler : fillerList) {
					JsonElement fillerOqeElement = Chason.convert(filler);
					FillerOqe fillerOqeJpa = Chason.convert(em, FillerOqe.class, fillerOqeElement);

					fillerOqeJpa.getId().setSignatureId(newSignatureId);
					em.persist(fillerOqeJpa);
				}
			}
			
			if(isFirstKick) {
				insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), signatureSeq, routingSignatureJpa.getUsername(), signatureProcessType, routingType, signatureJointNumber, signatureHull, nextRouting, routingSignatureJpa.getDateTime());
				insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(), signatureSeq, routingSignatureJpa.getUsername(), signatureProcessType, signatureJointNumber, signatureHull, nextRouting, routingSignatureJpa.getDateTime(), processCode, processDescription, deficiencyCode, deficiencyDescription, comment);

				
				if(signType != null && signType.equals("K")) {
					updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), signatureSeq, signatureProcessType, routingType, routingSignatureJpa.getSignType(), signWithOqesAndFillersList);
				}
			}
			else {
				updateStatusRoutingsSummary(routingSignatureJpa.getXrefId(), signatureSeq, signatureProcessType, routingType, routingSignatureJpa.getSignType());
			}
			
		}
		
		if(foundOpen) {
			RoutingSignatureJson openSignature = openRouting.getRoutingSignatureRecord();
			nextRouting = openSignature.getRoutingType();
			
			if(nextRouting != null && nextRouting.equals("WELD INT OR FINAL")) {
				updateFinalLayerOQE(openSignatureId);
			}
			
			if(!nextRouting.equals("")) {
				insertOrUpdateOverallDataTable(openSignature.getXrefId(), openSignature.getXrefSeq(), openSignature.getUsername(), processType, openSignature.getRoutingType(), jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()));
				insertOrUpdateOverallSeqDataTable(openSignature.getXrefId(), openSignature.getXrefSeq(), openSignature.getUsername(), processType, jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()), processCode, processDescription, deficiencyCode, deficiencyDescription, comment);
				updateRoutingsSummaryTable(openSignature.getXrefId(), openSignature.getXrefSeq(), processType, nextRouting, openSignature.getSignType(), signWithOqesAndFillersList);
			}
		}
		
		// In this case, this was an admin updates with only prevs, need to determine what the next routing is
		if(!foundFirstKick && !foundOpen) {
			nextRouting = openRecordForPrevs;
			insertOrUpdateOverallDataTable(xref, seq, userId, processType, "", jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()));
			insertOrUpdateOverallSeqDataTable(xref, seq, userId, processType, jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()), processCode, processDescription, deficiencyCode, deficiencyDescription, comment);
			updateRoutingsSummaryTable(xref, seq, processType, nextRouting, "P", signWithOqesAndFillersList);
		
			//determineNextRoutingAndUpdateTables(xref, seq, processType, jointNumber, hull, previousSeq, signWithOqesAndFillersList, processCode, processDescription, deficiencyCode, deficiencyDescription, comment);
			System.out.println("Next ROUTING is: " + nextRouting);
		}
		
		insertComment(comment, processCode, processDescription, deficiencyCode, deficiencyDescription, xref, seq, userId, userBadge, userDept, new Timestamp(new Date().getTime()));
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
		
		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);

	}
	
	private boolean checkForSuperUser() {
		boolean isSuperUser = false;
		
		//query authorization table and get list of appropriate user roles
		
		Query authQuery = em.createQuery("Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2");
		
		authQuery.setParameter("arg1", "SUPERUSER");
		authQuery.setParameter("arg2", "SUPERUSER");
		
		List<String> resultList = authQuery.getResultList();
		
		String[] userRoles = new String[0];
		String roles = "";
		
		if(resultList.size()>0) {
			roles = resultList.get(0);
			if(roles != null) {
				userRoles = roles.split(",");
			}
		}
		
		//checking for super user role
		for(String role : userRoles) {
			if(sc.isCallerInRole(role.trim())) {
				isSuperUser = true;
				break;
			}
		}
		
		//checking for userID
		if(isSuperUser == false) {
			for(String role : userRoles) {
				if(sc.getCallerPrincipal().getName()!=null && sc.getCallerPrincipal().getName().equals(role.trim())) {
					isSuperUser = true;
					break;
				}
			}
		}
		
		return isSuperUser;
	}
	
	private void insertOrUpdateOverallSeqDataTable(String xref, String sequence, String username, String processType, String jointNumber, String hull, String nextRouting, Timestamp dateTime, String processCode, String processDescription, String deficiencyCode, String deficiencyDescription, String comment) {
		Query queryForXref = em.createQuery("select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");
		
		queryForXref.setParameter("arg1", xref);
		queryForXref.setParameter("arg2", sequence);
		
		List<OverallXrefSeqData> overallDataList = queryForXref.getResultList();
		
		OverallXrefSeqData existingRecord = null;
		
		OverallXrefSeqData overallSeqDataJpa = new OverallXrefSeqData();
		
		OverallXrefSeqDataPK overallSeqDataPK = new OverallXrefSeqDataPK();
		
		overallSeqDataPK.setXrefId(xref);
		overallSeqDataPK.setXrefSeq(sequence);
		
		
		overallSeqDataJpa.setId(overallSeqDataPK);
		//overallSeqDataJpa.setCreatedTime(createdTime);//for intialize joint
		overallSeqDataJpa.setCurrentRouting(nextRouting);
		overallSeqDataJpa.setDeficiencyCode(deficiencyCode);
		overallSeqDataJpa.setDeficiencyDescription(deficiencyDescription);
		overallSeqDataJpa.setEventType("AUR");
		overallSeqDataJpa.setHull(hull);
		//overallSeqDataJpa.setIssuedTime(issuedTime);//for intialize joint
		overallSeqDataJpa.setJointNo(jointNumber);
		overallSeqDataJpa.setLastModifiedUser(username);
		overallSeqDataJpa.setModifiedTime(dateTime);
		overallSeqDataJpa.setOtherDescription(comment);
		overallSeqDataJpa.setProcessCode(processCode);
		overallSeqDataJpa.setProcessDescription(processDescription);
		overallSeqDataJpa.setProcessType(processType);
		overallSeqDataJpa.setStatus("O");
		
		// if the xref already exists in the table, we need to update the record
		if(overallDataList.size()>0) {
			existingRecord = overallDataList.get(0);
			
			if(existingRecord != null) {
				overallSeqDataJpa.setCreatedTime(existingRecord.getCreatedTime()); //getting these values off the existing record so that when we merge the records they are not set to null
				overallSeqDataJpa.setIssuedTime(existingRecord.getIssuedTime());
			}
			
			em.merge(overallSeqDataJpa);
		}
		// if the xref does not yet exist, we need to insert it into the table
		else {
			em.persist(overallSeqDataJpa);
		}
	}
	
	private void insertComment(String comment, String processCode, String processDescription, String deficiencyCode, String deficiencyDescription, String xref, String seq, String userId, String badge, String dept, Timestamp dateTime) {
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
		Query oqeQuery = em.createQuery("SELECT a from SignatureOqe a where  a.id.signatureId = :arg1");
		
		oqeQuery.setParameter("arg1", signatureId);
		
		List<SignatureOqe> resultListOqe = oqeQuery.getResultList();
		
		//Since we are opening a new layer, we need to set the final layer to No so we dont break playthrough logic
		//with admin update editorial
		for(SignatureOqe oqe : resultListOqe) {
			System.out.println("NAME:" + oqe.getId().getName());
			System.out.println("VALUE:" + oqe.getValue());
			if(oqe.getId().getName().equals("FINAL_LAYER")) {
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
		Query queryId = em.createQuery("select max(a.id) from RoutingSignature a where a.xrefId = :arg1 and a.username = :arg2");
		
		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", user);
		
		List requiredRoutings = queryId.getResultList();
		
		long id = (long) requiredRoutings.get(0);
		
		return id;
	}
	
	private String determineNextRoutingAndUpdateTables(String xrefId, String xrefSeq, String processType, String jointNumber, String hull, String previousSeq, List<SignWithOqesRequestJson> listOfSigs, String processCode, String processDescription, String deficiencyCode, String deficiencyDescription, String comment) {
		String nextRouting = "";
		RoutingSignatureJson lastGoodSign = null;
		
//			//QUERY TO GET LIST IN SORTED ORDER
//			
//			//NEED TO MAKE SURE THAT IT DOES NOT GET SIGNATURES WITH SOMETHING IN THE "KICKED" COLUMN OR ANY "K" signs
//			Query query = em.createQuery(
//					"Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.kicked = null and a.signType != 'K' order by a.changeNumber, a.routingType, a.dateTime");
//	
//			query.setParameter("arg1", xrefId);
//			query.setParameter("arg2", xrefSeq);
//			
//			List<RoutingSignature> resultList = query.getResultList();
		    List<SignatureWithOqesAndFillersJson> signWithOqeList = getReworkSignatureList(xrefId, xrefSeq, processType);
		    
			//Loop through until you find a good sign (partial(Z), sign(S), or prev(P), not kick)
			for(SignatureWithOqesAndFillersJson sigWithOqe : signWithOqeList) {
				RoutingSignatureJson sig = sigWithOqe.getSignature();
				if(sig.getSignType() !=null && (sig.getSignType().equals("S") || sig.getSignType().equals("Z") || sig.getSignType().equals("P"))) {
					if(sig.getXrefSeq().equals(xrefSeq)){
						lastGoodSign = sig;
					}
					//IF SIG IS NOT IN CURRENT PREV LIST AND SIG IS FROM LAST SEQ ITS NOT A GOOD SIGN
					else if((sig.getXrefSeq().equals(previousSeq) && isSigInList(sig, listOfSigs))) {
						lastGoodSign = sig;
					}
				}
			}
			
			System.out.println("AUR: Last Good Signature for XREF/n" + lastGoodSign.toString());
			
			//After loop, if the last good signature is a partial, then return that routing
			if(lastGoodSign.getSignType().equals("Z")) {
				nextRouting = lastGoodSign.getRoutingType();
			}
			//If it is a sign or prev then need to figure out what next routing is (not sure where to get the CONDITION here for transitioning)
			//Query State transition OR oqe table to see what conditional oqes apply, then call getNextRouting
			if(lastGoodSign.getSignType().equals("S") || lastGoodSign.getSignType().equals("P")) {
				String condition = checkForConditions(lastGoodSign);
				nextRouting = getNextRouting(lastGoodSign.getRoutingType(), processType, "S", condition);
			}

		
		if(!nextRouting.equals("")) {
			insertOrUpdateOverallDataTable(lastGoodSign.getXrefId(), xrefSeq, lastGoodSign.getUsername(), processType, lastGoodSign.getRoutingType(), jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()));
			insertOrUpdateOverallSeqDataTable(lastGoodSign.getXrefId(), xrefSeq, lastGoodSign.getUsername(), processType, jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()), processCode, processDescription, deficiencyCode, deficiencyDescription, comment);
			updateRoutingsSummaryTable(lastGoodSign.getXrefId(), xrefSeq, processType, nextRouting, lastGoodSign.getSignType(), listOfSigs);
		}
		
		return nextRouting;
	}
	
	private boolean isSigInList(RoutingSignatureJson sig, List<SignWithOqesRequestJson> listOfSigs) {
		
		for(SignWithOqesRequestJson sigFromList : listOfSigs){
			if(sigFromList.getRoutingSignatureRecord().getChangeNumber() == sig.getChangeNumber()) {
				return true;
			}
		}
		
		return false;
	}
	
	private List<SignatureWithOqesAndFillersJson> getReworkSignatureList(String xrefId, String xrefSeq, String processType) {
		Integer xrefSeqInt = Integer.parseInt(xrefSeq);
		
		if(xrefSeq != null && xrefSeqInt == 1) {
			List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList = Lists.newArrayList();
			
			Query query = em.createQuery(
					"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and a.kicked = null order by b.routingOrder, a.subRoute, a.changeNumber, a.dateTime");
	
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
	
			List<RoutingSignature> resultList = query.getResultList();
			
			List<RoutingSignature> listWithoutRegularKicks = filterOutNonReworkKicksOnCurrentSequence(resultList);
			
			List<RoutingSignature> currentSequenceLastOfRoutingType = filterDownToLastOfRoutingType(listWithoutRegularKicks);
	
			for (RoutingSignature rs : currentSequenceLastOfRoutingType) {
				long signatureId = rs.getId();
		
				// Create query to find all the matching signature OQE records using this
				// foreign key id
				Query signatureOQEQuery = em
						.createQuery("Select a from SignatureOqe a where a.id.signatureId = :arg1 order by a.counter");
				signatureOQEQuery.setParameter("arg1", signatureId);
	
				// Create query to find all the matching signature Filler records using this
				// foreign key id
				Query signatureFillerQuery = em
						.createQuery("Select a from FillerOqe a where a.id.signatureId = :arg1 order by a.id.counter");
				signatureFillerQuery.setParameter("arg1", signatureId);
	
				List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();
	
				List<FillerOqe> signatureFillers = signatureFillerQuery.getResultList();
	
				List<SignatureOqeJson> convertedSignatureOQE = convertSignatureOQE(signatureOQEs);
				List<FillerOqeJson> convertedSignatureFiller = convertSignatureFiller(signatureFillers);
	
				SignatureWithOqesAndFillersJson signatureWithOQEsAndFillers = new SignatureWithOqesAndFillersJson(
						new RoutingSignatureJson(rs), convertedSignatureOQE, convertedSignatureFiller);
	
				signsWithOQEsFillersList.add(signatureWithOQEsAndFillers);
			}
			
			return signsWithOQEsFillersList;
		}
		// If we are on an sequence greater than 1, than we need to get records from the current sequence and the previous one
		else if(xrefSeq !=null && xrefSeqInt > 1) {
			List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList = Lists.newArrayList();
			//List<SignatureWithOqesAndFillersJson> prevSeqSignsWithOQEsFillersList = Lists.newArrayList();
			
			Integer pastSequenceInt = xrefSeqInt - 1;
			
			String pastSeq = "";
			
			// if single digits, append a "0" to the front 
			if(pastSequenceInt<10) {
				pastSeq = "0" + Integer.toString(pastSequenceInt);
			}
			else {
				pastSeq = Integer.toString(pastSequenceInt);
			}
			
			Query query = em.createQuery(
					"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and a.kicked = null order by b.routingOrder, a.subRoute, a.changeNumber, a.dateTime");
	
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			
			Query queryPrev = em.createQuery(
					"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and a.kicked = null and a.signType != 'K' order by b.routingOrder, a.subRoute, a.changeNumber, a.dateTime");
	
			queryPrev.setParameter("arg1", xrefId);
			queryPrev.setParameter("arg2", pastSeq);
	
			List<RoutingSignature> resultList = query.getResultList();
			List<RoutingSignature> prevSeqResultList = queryPrev.getResultList();
			
			List<RoutingSignature> listWithoutRegularKicks = filterOutNonReworkKicksOnCurrentSequence(resultList);
			
			List<RoutingSignature> currentSequenceLastOfRoutingType = filterDownToLastOfRoutingType(listWithoutRegularKicks);
			List<RoutingSignature> prevSequenceLastOfRoutingType = filterDownToLastOfRoutingType(prevSeqResultList);
			
			List<RoutingSignature> combinedList = combineMissingRoutings(currentSequenceLastOfRoutingType, prevSequenceLastOfRoutingType);
			
			List<RoutingSignatureWithRoutingNumber> comparableList = Lists.newArrayList();
			
			for(RoutingSignature sig : combinedList) {
				String routingType = sig.getRoutingType();
				BigDecimal routingNumber = null;
				
				Query routingNumberQuery = em.createQuery(
						"Select a.sequence from Routing a where a.id.routingType = :arg1 and a.id.processType = :arg2");
		
				routingNumberQuery.setParameter("arg1", routingType);
				routingNumberQuery.setParameter("arg2", processType);
				List<BigDecimal> routingNumberResultList = routingNumberQuery.getResultList();
				
				for(BigDecimal routingNum : routingNumberResultList) {
					routingNumber = routingNum;
				}
				
				RoutingSignatureWithRoutingNumber signatureWithNumber = new RoutingSignatureWithRoutingNumber(sig, routingNumber);
				
				comparableList.add(signatureWithNumber);
			}
			
			//Sort here
			Collections.sort(comparableList, new RoutingSignatureComparator());
			
			List<RoutingSignature> sortedSignatureList = Lists.newArrayList();
			
			for(RoutingSignatureWithRoutingNumber sigNumber : comparableList) {
				RoutingSignature routingSig = convertBackToRoutingSignature(sigNumber);
				
				sortedSignatureList.add(routingSig);
			}
	
			for (RoutingSignature rs : sortedSignatureList) {
				long signatureId = rs.getId();
	
				// Create query to find all the matching signature OQE records using this
				// foreign key id
				Query signatureOQEQuery = em
						.createQuery("Select a from SignatureOqe a where a.id.signatureId = :arg1 order by a.counter");
				signatureOQEQuery.setParameter("arg1", signatureId);
	
				// Create query to find all the matching signature Filler records using this
				// foreign key id
				Query signatureFillerQuery = em
						.createQuery("Select a from FillerOqe a where a.id.signatureId = :arg1 order by a.id.counter");
				signatureFillerQuery.setParameter("arg1", signatureId);
	
				List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();
	
				List<FillerOqe> signatureFillers = signatureFillerQuery.getResultList();
	
				List<SignatureOqeJson> convertedSignatureOQE = convertSignatureOQE(signatureOQEs);
				List<FillerOqeJson> convertedSignatureFiller = convertSignatureFiller(signatureFillers);
	
				SignatureWithOqesAndFillersJson signatureWithOQEsAndFillers = new SignatureWithOqesAndFillersJson(
						new RoutingSignatureJson(rs), convertedSignatureOQE, convertedSignatureFiller);
	
				signsWithOQEsFillersList.add(signatureWithOQEsAndFillers);
				
			}
			
			return signsWithOQEsFillersList;
		}
		
		return null;
	}
		
	private List<RoutingSignature> filterOutNonReworkKicksOnCurrentSequence(List<RoutingSignature> resultList){
		List<RoutingSignature> filteredList = Lists.newArrayList();;
		
		//filter out any KICK routings that are missing the admin sign type
		for(RoutingSignature sig : resultList) {
			if(!(sig.getSignType().equals("K") && sig.getAdminSignType() == null)) {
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
		
		private List<RoutingSignature> combineMissingRoutings(List<RoutingSignature> currentSeqResultList, List<RoutingSignature> prevSeqResultList){
			List<RoutingSignature> tempList = Lists.newArrayList();
			
			for(RoutingSignature prevSig : prevSeqResultList) {
				String prevRoutingType = prevSig.getRoutingType();
				boolean alreadyExists = false;
				for(RoutingSignature currentSig : currentSeqResultList) {
					String currentRoutingType = currentSig.getRoutingType();
					if(prevRoutingType.equals(currentRoutingType)) {
						alreadyExists = true;
						break;
					}
				}
				if(alreadyExists == false) {
					tempList.add(prevSig);
				}
			}
			
			if(!tempList.isEmpty()) {
				currentSeqResultList.addAll(tempList);
			}
			
			return currentSeqResultList;
		}
		
		private List<RoutingSignature> filterDownToLastOfRoutingType(List<RoutingSignature> routingList){
			List<RoutingSignature> filteredList = Lists.newArrayList();
			
			
			RoutingSignature previousRouting = null;
			for(int i = 0; i < routingList.size(); i++) {//RoutingSignatureJson routing : routingList) {
				// do this for the first in the list
				RoutingSignature routing = routingList.get(i);
				
				if(routingList.size()==1) { //If there is only 1 in the list, just add it and continue (without this it was getting skipped over)
					filteredList.add(routingList.get(0));
					continue;
				}
				
				if(i == 0) {
					previousRouting = routingList.get(0);
					continue;
				}
				
				
				
				
				// If the current routing = the previous, then we have not yet gotten to the last in a routing type group
				if(routing.getRoutingType().equals(previousRouting.getRoutingType())// && routing.getChangeNumber().equals(previousRouting.getChangeNumber()) 
						&& subRoutesMatch(routing, previousRouting)) {
					if(!routing.getRoutingType().equals("WELD INT OR FINAL")) {
						previousRouting = routing;
					}
					else if(routing.getRoutingType().equals("WELD INT OR FINAL") && routing.getChangeNumber().equals(previousRouting.getChangeNumber()) ) {
						previousRouting = routing;
					}
					else if(routing.getRoutingType().equals("WELD INT OR FINAL")){
						// Else, it is a new routing type, meaning we got to the last of a routing type and we want to add that to the filtered list
						filteredList.add(previousRouting);
						previousRouting = routing;
					}
				}
				else {
					// Else, it is a new routing type, meaning we got to the last of a routing type and we want to add that to the filtered list
					filteredList.add(previousRouting);
					previousRouting = routing;
				}
				
				// The last in this list will be the last of a change # group for a routing
				// because of the way the logic is, this had to be added or the last routing would be skipped over
					if(i == routingList.size()-1) {
						filteredList.add(routing);
					}
			}
			
			return filteredList;
		}
		
		private boolean subRoutesMatch(RoutingSignature currentSeq, RoutingSignature previousSeq) {
			
			if(currentSeq.getSubRoute() == null && previousSeq.getSubRoute() == null) {
				return true;
			}
			else if(currentSeq.getSubRoute() == null && previousSeq.getSubRoute() != null) {
				return false;
			}
			else if(currentSeq.getSubRoute() != null && previousSeq.getSubRoute() == null) {
				return false;
			}
			else if(currentSeq.getSubRoute().equals(previousSeq.getSubRoute())) {
				return true;
			}
			else {
				return false;
			}
		}
		
		private List<SignatureOqeJson> convertSignatureOQE(List<SignatureOqe> results) {
			List<SignatureOqeJson> sigOqe = new ArrayList<>();
			for (SignatureOqe signatureOQE : results) {
				sigOqe.add(new SignatureOqeJson(signatureOQE));
			}

			return sigOqe;
		}
		
		private List<FillerOqeJson> convertSignatureFiller(List<FillerOqe> results) {
			List<FillerOqeJson> sigFiller = new ArrayList<>();
			for (FillerOqe signatureFiller : results) {
				sigFiller.add(new FillerOqeJson(signatureFiller));
			}
			
			return sigFiller;
		}	
	
	private String checkForConditions(RoutingSignatureJson signature) {
		String oqeName = "";
		String conditionValue = "";
		String conditionName = "";
		boolean routingTypeHasCondition = false;
		
		long id = signature.getId();
		//String idString = Long.toString(id);
		String routingType = signature.getRoutingType();
		
		Query conditionQuery = em.createQuery("Select a from RoutingTypeOqe a where a.id.routingType = :arg1");
		conditionQuery.setParameter("arg1", routingType);
		
		List<RoutingTypeOqe> resultList = conditionQuery.getResultList();
		
		for(RoutingTypeOqe result : resultList) {
			if(result.getCondition()!=null && !result.getCondition().equals("NONE")) {
				routingTypeHasCondition = true;
				oqeName = result.getId().getOqe();
				conditionName = result.getCondition();
			}
		}
		
		if(routingTypeHasCondition) {
			Query oqeQuery = em.createQuery("SELECT a from SignatureOqe a where  a.id.signatureId = :arg1");
			oqeQuery.setParameter("arg1", id);
			
			List<SignatureOqe> resultListOqe = oqeQuery.getResultList();
			
			for(SignatureOqe oqe : resultListOqe) {
				if(oqe.getId().getName().equals(oqeName)) {
					conditionValue = oqe.getValue();
				}
			}
		}
		
		 //Special Scenario for WELD INT OR FINAL P2 Routing.  We Still need to get the Signature OQE records for the last good signature.
		//  If one of the OQE records is FINAL_LAYER = YES then we go to FINAL NDT.  Else if there is no FINAL LAYER OQE record then the condition should 
		// be set to FINAL_LAYER_NO in order to stay in the same routing as defined by the state transition table.
		else if(routingType.equalsIgnoreCase("WELD INT OR FINAL")) {
			Query oqeQuery = em.createQuery("SELECT a from SignatureOqe a where  a.id.signatureId = :arg1");
			oqeQuery.setParameter("arg1", id);
			
			conditionName = "FINAL_LAYER_NO"; //Default
			
			List<SignatureOqe> resultListOqe = oqeQuery.getResultList();
			
			for(SignatureOqe oqe : resultListOqe) {
				if(oqe.getId().getName().equals("FINAL_LAYER")) {  //FINAL_LAYER OQE found for this signature indicating that it can only be YES.
					conditionName = "FINAL_LAYER_YES";
				}
			}
		}
		
		
		System.out.println("ROUTING TYPE IS: " + routingType);
		System.out.println(id);
		System.out.println("CONDITION VALUE IS: " + conditionValue);
		System.out.println("CONDITION NAME IS: " + conditionName);
		
		if(conditionValue.equalsIgnoreCase("YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_NO")) {
			System.out.println("Special Scenario Conditions: " + conditionName);
			return conditionName;
		}
		else {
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

		if (nextRoutingList != null && nextRoutingList.size()>0 ) {
			nextRouting = nextRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find next routing/state in the state transition table");
		}

		return nextRouting;
	}
	
	private void updateStatusRoutingsSummary(String xref, String sequence, String processType, String routingType, String signType) {
		
		// Then GET the specific record for this routing and set status to S 
		// THIS IS FOR A SPECIAL CASE WHERE MORE THAN ONE ADMIN UPDATE WAS DONE, we do not want to leave an O routing from the last admin update as O.
		Query queryForRouting = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

		queryForRouting.setParameter("arg1", xref);
		queryForRouting.setParameter("arg2", sequence);
		queryForRouting.setParameter("arg3", processType);
		queryForRouting.setParameter("arg4", routingType);
		
		List<RoutingsSummary> currentRoutingList = queryForRouting.getResultList();
		
		RoutingsSummary currentRouting;
		
		if(currentRoutingList!=null) {
			currentRouting = currentRoutingList.get(0);
		}
		else {
			throw new BadRequestException("Unable to find record for xref in routing summary table"); 
		}
		
		if(signType !=null && signType.equals("K")) {
			currentRouting.setStatus("O");
		}
		else if(signType !=null && signType.equals("P")) {
			currentRouting.setStatus("P");
		}
		else if(signType !=null && signType.equals("S")) {
			currentRouting.setStatus("S");
		}
		
		em.merge(currentRouting);
	}
	
	private void updateRoutingsSummaryTable(String xref, String sequence, String processType, String routingType, String signType, List<SignWithOqesRequestJson> signWithOqesAndFillersList) {
		
		// GET all of the routing summary records and set current routing to N
		Query queryForAllRoutings = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3");

		queryForAllRoutings.setParameter("arg1", xref);
		queryForAllRoutings.setParameter("arg2", sequence);
		queryForAllRoutings.setParameter("arg3", processType);
		
		List<RoutingsSummary> allRoutingsList = queryForAllRoutings.getResultList();
		
		List<String> listOfRoutingsToDeactivate = Lists.newArrayList();
		
		List<String> listOfRoutingsToActivate = Lists.newArrayList();
		
		for(SignWithOqesRequestJson reworkListSignature : signWithOqesAndFillersList) {
			String reworkRoutingType = "";
			String reworkSignType = "";
			
			if(reworkListSignature.getRoutingSignatureRecord() != null) {
				if(reworkListSignature.getRoutingSignatureRecord().getRoutingType() != null) {
					reworkRoutingType = reworkListSignature.getRoutingSignatureRecord().getRoutingType();
				}
				if(reworkListSignature.getRoutingSignatureRecord().getSignType() != null) {
					reworkSignType = reworkListSignature.getRoutingSignatureRecord().getSignType();
				}
			}
			
			if ((reworkRoutingType.equalsIgnoreCase("GRADE A") || reworkRoutingType.equalsIgnoreCase("BUDDY CHECK")
							|| reworkRoutingType.equalsIgnoreCase("ROOT UNSAT CORRECTED")
							|| reworkRoutingType.equalsIgnoreCase("UNSAT CORRECTED"))) {

				if(reworkSignType.equals("K")) {
					listOfRoutingsToDeactivate.add(reworkRoutingType);
				}
				if(reworkSignType.equals("P")) {
					listOfRoutingsToActivate.add(reworkRoutingType);
				}
			}
		}
		
		for (RoutingsSummary routing : allRoutingsList) {

			String summaryRoutingType = "";
			
			if(routing.getId() != null) {
				if(routing.getId().getRoutingType() != null) {
					summaryRoutingType = routing.getId().getRoutingType();
				}
			}
			
			String routingTypeName = routing.getId().getRoutingType();
			
			System.out.println("Routing Summary Current Record: " + routingTypeName);

			if(listOfRoutingsToDeactivate.contains(summaryRoutingType.trim())) {
				System.out.println("Deactivating routing type " + summaryRoutingType + " in routings summary table");
				routing.setActivated("N");
			}
			else if(listOfRoutingsToActivate.contains(summaryRoutingType.trim())) {
				System.out.println("Activating routing type " + summaryRoutingType + " in routings summary table");
				routing.setActivated("Y");
			}
			
			// If one of the Optional Defined Routing for P2 then set to not activated
			if (routing.getCurrentRouting() != null && !routing.getCurrentRouting().equals("N")) {
				routing.setCurrentRouting("N");
				em.merge(routing);
			}
		}
		
		
		
		// Then GET the specific record for the first kicked routing and set the current routing to Y
		Query queryForRouting = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

		queryForRouting.setParameter("arg1", xref);
		queryForRouting.setParameter("arg2", sequence);
		queryForRouting.setParameter("arg3", processType);
		queryForRouting.setParameter("arg4", routingType);
		
		List<RoutingsSummary> currentRoutingList = queryForRouting.getResultList();
		
		RoutingsSummary currentRouting;
		
		if(currentRoutingList!=null) {
			currentRouting = currentRoutingList.get(0);
		}
		else {
			throw new BadRequestException("Unable to find record for xref in routing summary table"); 
		}
		
		currentRouting.setStatus("O");

		currentRouting.setCurrentRouting("Y");
		
		currentRouting.setActivated("Y");
		
		em.merge(currentRouting);
		

	}
	
	private void setKickedFlagOnOriginalSignature(String signType, long signatureId, Timestamp dateTime) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.id = :arg1");
		
		queryId.setParameter("arg1", signatureId);
		
		List<RoutingSignature> signatureList = queryId.getResultList();
		
		RoutingSignature signature = signatureList.get(0);
		
		signature.setKicked(signType);
		signature.setModifiedTime(dateTime);
		signature.setAdminSignType("Rework");
		
		em.merge(signature);
	}

	private void insertOrUpdateOverallDataTable(String xref, String sequence, String username, String processType, String routingType, String jointNumber, String hull, String nextRouting, Timestamp dateTime) {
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
		if(overallDataList.size()>0) {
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
	
	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
	}
	
	@Override
	public String getOutput() {
		return output;
	}
	
}
