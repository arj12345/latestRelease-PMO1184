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
import com.gdeb.pplscpj.backend.json.AdminUpdateEditorialRequestJson;
import com.gdeb.pplscpj.backend.json.FillerOqeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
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
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.PaperlessUtils;
import com.gdeb.pplscpj.util.UserAuthException;
import com.google.gson.JsonElement;

public class AdminUpdateEditorialTransaction extends Transaction{

	private byte[] content;
	private String output;

	public AdminUpdateEditorialTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {
		
		AdminUpdateEditorialRequestJson json = null;
		
		boolean foundFirstKick = false;
		
		String nextRouting = "";
		
		try {
		   json = gson.fromJson(toJson(content), AdminUpdateEditorialRequestJson.class);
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
		String lastModified = json.getLastModified();
		boolean exclusionInspection = json.isExclusionInspection();
		
		
		String xref = "";
		String seq = "";
		String processType = "";
		String jointNumber = "";
		String hull = "";
		String stopLightStatus = "";
		
		if(signWithOqesAndFillersList !=null) {
			if(signWithOqesAndFillersList.get(0) != null) {
				if(signWithOqesAndFillersList.get(0).getRoutingSignatureRecord() !=null) {
					xref = signWithOqesAndFillersList.get(0).getRoutingSignatureRecord().getXrefId();
					seq = signWithOqesAndFillersList.get(0).getRoutingSignatureRecord().getXrefSeq();
					processType = signWithOqesAndFillersList.get(0).getProcessType();
					jointNumber = signWithOqesAndFillersList.get(0).getJointNumber();
					hull = signWithOqesAndFillersList.get(0).getHull();
					stopLightStatus = signWithOqesAndFillersList.get(0).getStopLightStatus();
				}
			}
		}
		
		boolean isXrefUpToDate = PaperlessUtils.isXrefUpToDate(em, xref, lastModified);
		
		if(!isXrefUpToDate) {
			throw new OutOfSyncException(
					"This xref is not in sync with the database, please refresh your page");
		}
		
		boolean isSuperUser = checkForSuperUser(processType);
		
		if(isSuperUser == false) {
			//query authorization table and get list of appropriate user roles
	
			Query authQuery = em.createQuery("Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.processType = :arg2");
			
			authQuery.setParameter("arg1", "EDITORIAL");
			authQuery.setParameter("arg2", processType);
			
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
				throw new UserAuthException("User does not have permissions to perform an admin update editorial");
			}
		}
		
		// This is for a special case where the PLY PRE had been kicked, and is now preved through an admin update
		// This service will not know what the stoplight status is since ply pre was kicked, so we
		// have to grab it off of the prev'd PLY PRE routing
		if(processType.equals("POLY") && stopLightStatus.equals("NA")) {
			for(SignWithOqesRequestJson sig : signWithOqesAndFillersList) {
				if(sig.getRoutingSignatureRecord().getRoutingType().equals("PLY PRE")) {
					List<SignatureOqeJson> oqes = sig.getRoutingOqeList();
					for(SignatureOqeJson oqe : oqes) {
						if(oqe.getId().getName().equals("POLY_STOPLIGHT_STATUS")) {
							stopLightStatus = oqe.getValue();
						}
					}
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
			List<SignatureOQESJson> oqeCollections = signWithOqesAndFillers.getOqeCollections();
			String signType = routingSignature.getSignType();
			String routingType = routingSignature.getRoutingType();
			String userName = routingSignature.getUsername();
			String badge = routingSignature.getBadge();
			BigDecimal subRoute = routingSignature.getSubRoute();
			
			System.out.println(routingType);
			
			if(signType != null && signType.equals("K") && foundFirstKick == false) {
				nextRouting = routingSignature.getRoutingType();
				foundFirstKick = true;
				isFirstKick = true;
				System.out.println("FOUND FIRST KICK");
			}
			
			//Clear any previous Kick that were pending.  For each routing we only want to mark the latest Kick Sign as Pending.
			clearRoutingPendingFlag(xref, routingType, signatureId);

			
			JsonElement routingSignatureElement = Chason.convert(routingSignature);
			RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);
			
			Timestamp dateTime = new Timestamp(new Date().getTime());
			
			if(signType != null && signType.equals("K")){
				routingSignatureJpa.setPending("P");
			}
			
			routingSignatureJpa.setDateTime(dateTime);
			//Use routing signatures table sequence nextVal method to get the latest unique id.
			long newSignatureId = routingSignatureJpa.getNextValue(em);
			routingSignatureJpa.setId(newSignatureId);
			
			// Set the change number to be the same as the original signature so that they are grouped together
			BigDecimal changeNumber = getChangeNumberFromOriginalSignature(signatureId);
			
			routingSignatureJpa.setChangeNumber(changeNumber);
			
			routingSignatureJpa.setAdminSignType("Editorial");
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
			
			if(oqeCollections != null && oqeCollections.size()>0) {
				for(SignatureOQESJson oqes : oqeCollections) {
					JsonElement oqesElement = Chason.convert(oqes);
					SignatureOQES oqesJpa = Chason.convert(em, SignatureOQES.class, oqesElement);

					oqesJpa.getId().setSignatureId(newSignatureId);
					em.persist(oqesJpa);
				}
			}
			
			if(isFirstKick) {
				insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), signatureProcessType, routingType, signatureJointNumber, signatureHull, nextRouting, routingSignatureJpa.getDateTime());
			
				insertOrUpdateOverallSeqDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), signatureProcessType, signatureJointNumber, signatureHull, nextRouting, routingSignatureJpa.getDateTime(), processCode, processDescription, deficiencyCode, deficiencyDescription, comment);

				if(signType != null && signType.equals("K")) {
					updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), signatureProcessType, routingType, routingSignatureJpa.getSignType());
				}
			}
			else {
				updateStatusRoutingsSummary(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), signatureProcessType, routingType, routingSignatureJpa.getSignType());
			}
			
		}
		
		// In this case, this was an admin updates with only prevs and no kicks, need to determine what the next routing is
		if(!foundFirstKick) {
			nextRouting = determineNextRoutingAndUpdateTables(xref, seq, processType, jointNumber, hull, processCode, processDescription, deficiencyCode, deficiencyDescription, comment, stopLightStatus, exclusionInspection);
			System.out.println("Next ROUTING is: " + nextRouting);
		}
		
		insertComment(comment, processCode, processDescription, deficiencyCode, deficiencyDescription, xref, seq, userId, userBadge, userDept, new Timestamp(new Date().getTime()));
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
		
		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);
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
		commentRecord.setCommentType("AUE");
		
		em.persist(commentRecord);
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
	
	private String determineNextRoutingAndUpdateTables(String xrefId, String xrefSeq, String processType, String jointNumber, String hull, String processCode, String processDescription, String deficiencyCode, String deficiencyDescription, String comment, String stopLightStatus, boolean exclusionInspection) {
		String nextRouting = "";
		RoutingSignature lastGoodSign = null;
		
		Query kickQuery = em.createQuery(
				"Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.signType = 'K' and a.pending = 'P' order by a.changeNumber, a.dateTime");

		kickQuery.setParameter("arg1", xrefId);
		kickQuery.setParameter("arg2", xrefSeq);
		
		List<RoutingSignature> kickResultList = kickQuery.getResultList();
		
		for(RoutingSignature pendingK : kickResultList) {
			nextRouting = pendingK.getRoutingType();
			lastGoodSign = pendingK;
			break;
		}
		
		//If there were no pending kicks, then we need to look for the last good signature
		if(nextRouting.equals("")) {
			//QUERY TO GET LIST IN SORTED ORDER
			
			//NEED TO MAKE SURE THAT IT DOES NOT GET SIGNATURES WITH SOMETHING IN THE "KICKED" COLUMN OR ANY "K" signs
			Query query = em.createQuery(
					"Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.kicked = null and a.signType != 'K' order by a.changeNumber, a.dateTime");
	
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			
			List<RoutingSignature> resultList = query.getResultList();
			
			//Loop through until you find a good sign (partial(Z), sign(S), or prev(P), not kick)
			for(RoutingSignature sig : resultList) {
				if(sig.getSignType() !=null && (sig.getSignType().equals("S") || sig.getSignType().equals("Z") || sig.getSignType().equals("P"))) {
					lastGoodSign = sig;
				}
			}
			
			System.out.println("AUE: Last Good Signature for XREF/n" + lastGoodSign.toString());
			
			//After loop, if the last good signature is a partial, then return that routing
			if(lastGoodSign.getSignType().equals("Z")) {
				nextRouting = lastGoodSign.getRoutingType();
			}
			//If it is a sign or prev then need to figure out what next routing is (not sure where to get the CONDITION here for transitioning)
			//Query State transition OR oqe table to see what conditional oqes apply, then call getNextRouting
			if(lastGoodSign.getSignType().equals("S") || lastGoodSign.getSignType().equals("P")) {
				String condition = checkForConditions(lastGoodSign, stopLightStatus, exclusionInspection);
				nextRouting = getNextRouting(lastGoodSign.getRoutingType(), processType, "S", condition);
			}
		}
		
		if(!nextRouting.equals("")) {
			insertOrUpdateOverallDataTable(lastGoodSign.getXrefId(), lastGoodSign.getXrefSeq(), lastGoodSign.getUsername(), processType, lastGoodSign.getRoutingType(), jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()));
			insertOrUpdateOverallSeqDataTable(lastGoodSign.getXrefId(), lastGoodSign.getXrefSeq(), lastGoodSign.getUsername(), processType, jointNumber, hull, nextRouting, new Timestamp(new Date().getTime()), processCode, processDescription, deficiencyCode, deficiencyDescription, comment);
			updateRoutingsSummaryTable(lastGoodSign.getXrefId(), lastGoodSign.getXrefSeq(), processType, nextRouting, lastGoodSign.getSignType());
		}
		
		return nextRouting;
	}
	
	
	private String checkForConditions(RoutingSignature signature, String stopLightStatus, boolean exclusionInspection) {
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
		else if(routingType.equalsIgnoreCase("PLY LAYER")) {
			BigDecimal layerNumber = signature.getSubRoute();
			Integer currentLayer = layerNumber.intValue();
			
			if (stopLightStatus !=null && stopLightStatus.equals("RED")) {
				conditionName = "RED";
	      }
	      else if (stopLightStatus !=null && (stopLightStatus.equals("YELLOW") || stopLightStatus.equals("GREEN"))) {

	        Integer modulusThree = (currentLayer - 1) % 3;

	        if (currentLayer == 1 || (modulusThree == 0)) {
	        	conditionName = "YELLOW";
	        }
	      }
	      if(conditionName.equals("")){
	    	  	Query oqeQuery = em.createQuery("SELECT a from SignatureOqe a where  a.id.signatureId = :arg1");
	    	  
	    	  	long idLong = signature.getId();
	    	  	
				oqeQuery.setParameter("arg1", idLong);
				
				List<SignatureOqe> resultListOqe = oqeQuery.getResultList();
				
				for(SignatureOqe oqe : resultListOqe) {
					if(oqe.getId().getName() !=null && oqe.getId().getName().trim().equals("LAST_LAYER")) {
						String lastLayer = oqe.getValue();
						if(lastLayer!=null && lastLayer.equals("YES")){
							conditionName = "FINAL_LAYER=YES";
						}
						else if(lastLayer!=null && lastLayer.equals("NO")){
							conditionName = "FINAL_LAYER=NO";
						}
					}
				}
	      }
		}
		else if(routingType.equalsIgnoreCase("PLY CHECK")) {
			BigDecimal layerNumber = signature.getSubRoute();
			String xrefId = signature.getXrefId();
			String xrefSeq = signature.getXrefSeq();
			
			Query sigsForLayerQuery = em.createQuery(
					"Select a.id from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.subRoute = :arg3 and a.kicked = null and a.routingType = 'PLY LAYER'");

			sigsForLayerQuery.setParameter("arg1", xrefId);
			sigsForLayerQuery.setParameter("arg2", xrefSeq);
			sigsForLayerQuery.setParameter("arg3", layerNumber);
			
			List<Long> resultListSigsForLayer = (List<Long>)sigsForLayerQuery.getResultList();
			
			for(Long sigId : resultListSigsForLayer){
				Query oqeQuery = em.createQuery("SELECT a from SignatureOqe a where  a.id.signatureId = :arg1");
				oqeQuery.setParameter("arg1", sigId);
				
				List<SignatureOqe> resultListOqe = oqeQuery.getResultList();
				
				for(SignatureOqe oqe : resultListOqe){
					if(oqe.getId().getName() !=null && oqe.getId().getName().trim().equals("LAST_LAYER")) {
						String lastLayer = oqe.getValue();
						if(lastLayer!=null && lastLayer.equals("YES")){
							conditionName = "FINAL_LAYER=YES";
						}
					}
				}
			
			}
		}
		else if(routingType.equalsIgnoreCase("PIP TRADE RTI") || routingType.equalsIgnoreCase("BURN JS RTI") || routingType.equalsIgnoreCase("CAULK JS RTI")) {
			String remainingBadges = verifyBadgesAndSignCount(signature.getXrefId(), signature.getXrefSeq(), signature.getRoutingType());
			
			if(remainingBadges.equals("0")) { // for AUE we check for zero here, since one of the signs is being preved and we have already persisted that signature to the table
				if((routingType.equals("PIP TRADE RTI") || routingType.equals("BURN JS RTI")) && exclusionInspection) { //if we are on LEADP1 and there is an exclusion inspection value
					conditionName = "FINAL_SIGN_PANEL";
				}
				else {
					conditionName = "FINAL_SIGN";
				}
			}
			else if (!remainingBadges.equals("0")) {
				conditionName = "INTERIM_SIGN";
			}
		}
		
		if(conditionValue.equalsIgnoreCase("YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_NO")
				|| conditionName.equalsIgnoreCase("FINAL_LAYER=YES") || conditionName.equalsIgnoreCase("FINAL_LAYER=NO") || conditionName.equalsIgnoreCase("RED")
				|| conditionName.equalsIgnoreCase("YELLOW")
				|| conditionName.equalsIgnoreCase("GREEN")
				|| conditionName.equalsIgnoreCase("FINAL_SIGN_PANEL")
				|| conditionName.equalsIgnoreCase("FINAL_SIGN")
				|| conditionName.equalsIgnoreCase("INTERIM_SIGN")){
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

		System.out.println("ROUTING TYPE IS: " + routingType);
		System.out.println("processType IS: " + processType);
		System.out.println("signType IS: " + signType);
		System.out.println("CONDITION NAME IS: " + condition);
		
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
	
	private void clearOldPendings(String xref) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.xrefId = :arg1");
		
		queryId.setParameter("arg1", xref);
		
		List<RoutingSignature> signatureList = queryId.getResultList();
		
		for(RoutingSignature sig : signatureList) {
			if(sig.getPending() !=null && sig.getPending()!="") {
				sig.setPending(null);
				em.merge(sig);
			}
		}
		
		
	}
	
	private String verifyBadgesAndSignCount(String xrefId, String xrefSeq, String routingType) {
		
		Query roAssignQuery = em.createQuery("SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'ROASSIGN' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc");
		
		roAssignQuery.setParameter("arg1", xrefId);
		roAssignQuery.setParameter("arg2", xrefSeq);
		
		List<RoutingSignature> roAssignSigs = roAssignQuery.getResultList();
		
		List<String> badges = new ArrayList<>();
		
		// for each signature record, we need to query the oqe table to get its corresponding BADGE_NUMBER1, BADGE_NUMBER2, and BADGE_NUMBER3 oqes
		for(RoutingSignature result : roAssignSigs) {
			long signatureId = result.getId();
			Query oqeQuery = em.createQuery("SELECT a from SignatureOqe a where  a.id.signatureId = :arg1");
			oqeQuery.setParameter("arg1", signatureId);
			List<SignatureOqe> resultListOqe = oqeQuery.getResultList();
			
			for(SignatureOqe oqe : resultListOqe) {
				if(oqe.getId().getName() !=null && oqe.getId().getName().trim().equals("BADGE_NUMBER1")) {
					if(oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
						
						badges.add(oqe.getValue());
					}
				}
				else if(oqe.getId().getName() !=null && oqe.getId().getName().trim().equals("BADGE_NUMBER2")) {
					if(oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {

						badges.add(oqe.getValue());
					}
				}
				else if(oqe.getId().getName() !=null && oqe.getId().getName().trim().equals("BADGE_NUMBER3")) {
					if(oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
						
						badges.add(oqe.getValue());
					}
				}
			}
		}
		
		int roAssignBadgesSize = badges.size();
		
		System.out.println("SIZE OF THE BADGE ARRAY IS " + roAssignBadgesSize);
		
		List<String> badgesToRemove = new ArrayList<>();
		//List<String> filteredDownBadges = new ArrayList<>();
		
		// get the existing signs for our current routing type to see how many more we need
		Query existingSignsQuery = em.createQuery("SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc");
		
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
	
	private void clearRoutingPendingFlag(String xref, String routingType, long signatureId) {
		Query queryId = em
				.createQuery("select a from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.id = :arg3");

		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", routingType);
		queryId.setParameter("arg3", signatureId);
		
		List<RoutingSignature> signatureList = queryId.getResultList();

		System.out.println("Clear Pending Flag on " + xref + " Routing Type " + routingType + " Sign ID " + signatureId);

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
	
	private long getIdForOqe(String xref, String user) {
		Query queryId = em.createQuery("select max(a.id) from RoutingSignature a where a.xrefId = :arg1 and a.username = :arg2");
		
		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", user);
		
		List requiredRoutings = queryId.getResultList();
		
		long id = (long) requiredRoutings.get(0);
		
		return id;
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
		overallSeqDataJpa.setEventType("AUE");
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
	
	private void updateRoutingsSummaryTable(String xref, String sequence, String processType, String routingType, String signType) {
		
		// GET all of the routing summary records and set current routing to N
		Query queryForAllRoutings = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3");

		queryForAllRoutings.setParameter("arg1", xref);
		queryForAllRoutings.setParameter("arg2", sequence);
		queryForAllRoutings.setParameter("arg3", processType);
		
		List<RoutingsSummary> allRoutingsList = queryForAllRoutings.getResultList();
		
		for(RoutingsSummary routing : allRoutingsList) {
			if(routing.getCurrentRouting()!=null && !routing.getCurrentRouting().equals("N")) {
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
		
		System.out.println("TESTING xref");
		System.out.println(xref);
		System.out.println("TESTING sequence");
		System.out.println(sequence);
		System.out.println("TESTING process type");
		System.out.println(processType);
		System.out.println("TESTING routing type");
		System.out.println(routingType);
		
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
		
		em.merge(currentRouting);
		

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
		else {
			currentRouting.setStatus("S");
		}
		
		em.merge(currentRouting);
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
