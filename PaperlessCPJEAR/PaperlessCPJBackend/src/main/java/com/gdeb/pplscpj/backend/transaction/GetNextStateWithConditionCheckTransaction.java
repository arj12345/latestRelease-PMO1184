package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.ListOfSignaturesWithOqesFillersProcessTypeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesFillersAndProcessTypeJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.util.RoutingSignatureWithProcessTypeComparator;
import com.gdeb.pplscpj.util.RoutingSignatureWithRoutingNumber;
import com.google.common.collect.Lists;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.lead.LeadType;


public class GetNextStateWithConditionCheckTransaction extends Transaction{
	//SignatureWithOqesAndFillersJson
	
	private byte[] content;
	private String output;

	public GetNextStateWithConditionCheckTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}
	
	@Override
	public void execute() {
		
		ListOfSignaturesWithOqesFillersProcessTypeJson json = null;

		try {
			json = gson.fromJson(toJson(content), ListOfSignaturesWithOqesFillersProcessTypeJson.class);
		} catch (Throwable e) {
		}
		if (json == null) {
			throw new BadRequestException("Form provided was improperly formatted.");
		}
		
		List<SignatureWithOqesFillersAndProcessTypeJson> signatures = json.getListOfSignatures();
		String stopLightStatus = json.getStopLightStatus();
		boolean exclusionInspection = json.isExclusionInspection();
		String action = json.getAction();
		String jointType = json.getJointType();
		String leadTrade = json.getLeadTrade();
		String specialCondition = json.getSpecialCondition();
		
		SignatureWithOqesFillersAndProcessTypeJson lastPrev = getLastPrevFromSortedList(signatures);
		
		RoutingSignatureJson signature = lastPrev.getSignature();
		String processType = lastPrev.getProcessType();
		String routingType = signature.getRoutingType();
		String signType = "S"; //hardcoded to S since new app was passing in S P or K, in theory those are both "S" when it comes to state transition table
		
		
		List<SignatureOQESJson> oqes = lastPrev.getOqes();
		
		// This is for a special case where the PLY PRE had been kicked, and is now preved through an admin update
		// This service will not know what the stoplight status is since ply pre was kicked, so we
		// have to grab it off of the prev'd PLY PRE routing
		if(processType.equals("POLY") && stopLightStatus.equals("NA")) {
			for(SignatureWithOqesFillersAndProcessTypeJson sig : signatures) {
				if(sig.getSignature().getRoutingType().equals("PLY PRE")) {
					List<SignatureOQESJson> plyPreOqes = sig.getOqes();
					for(SignatureOQESJson oqe : plyPreOqes) {
						if(oqe.getName().equals("POLY_STOPLIGHT_STATUS")) {
							stopLightStatus = oqe.getValue();
						}
					}
				}
			}
		}
		
		String condition = "NONE";  //default special condition
		
		//For Lead Process Types figure out in Lead class if any special conditions for state transition is needed outside of NONE.
		if(processType.contains("LEAD")) {
			LeadType lead = new LeadType(em, signatures, signature, oqes, exclusionInspection, action);
			condition = lead.getSpecialConditon();
		}
		else if(processType.equals("P1") && specialCondition != null) {
			condition = specialCondition;
		}
		else {
		    condition = checkForConditions(signature, oqes, stopLightStatus, jointType, leadTrade, processType, routingType);
		}
		
		String nextRouting = getNextRouting(routingType, processType, signType, condition);
		
		if(nextRouting.contains("ERROR:")) {
			setOutput(new SimpleResponse(false, nextRouting));
		}
		else {
			setOutput(createResponse(nextRouting));
		}
	}
	
	private SignatureWithOqesFillersAndProcessTypeJson getLastPrevFromSortedList(List<SignatureWithOqesFillersAndProcessTypeJson> signatures) {
		List<SignatureWithOqesFillersAndProcessTypeJson> comparableList = Lists.newArrayList();
		
		for(SignatureWithOqesFillersAndProcessTypeJson sigObject : signatures) {
			RoutingSignatureJson signature = sigObject.getSignature();
			String routingType = signature.getRoutingType();
			String processType = sigObject.getProcessType();
			BigDecimal routingNumber = null;
			BigDecimal secondaryRoutingNumber = null;
			
			Query routingNumberQuery = em.createQuery(
					"Select a from Routing a where a.id.routingType = :arg1 and a.id.processType = :arg2");
	
			routingNumberQuery.setParameter("arg1", routingType);
			routingNumberQuery.setParameter("arg2", processType);
			List<Routing> routingResultList = routingNumberQuery.getResultList();
			
			for(Routing routing : routingResultList) {
				routingNumber = routing.getRoutingOrder();
				secondaryRoutingNumber = routing.getRoutingOrderSecondary();
				
			}
			
			sigObject.setRoutingNumber(routingNumber);
			sigObject.setSecondaryRoutingNumber(secondaryRoutingNumber);
			//RoutingSignatureWithRoutingNumber signatureWithNumber = new RoutingSignatureWithRoutingNumber(sig, routingNumber);
			
			comparableList.add(sigObject);
		}
		
		//Sort here
		Collections.sort(comparableList, new RoutingSignatureWithProcessTypeComparator());
		
		SignatureWithOqesFillersAndProcessTypeJson lastPrev = comparableList.get(comparableList.size() - 1);
		
		return lastPrev;
	}
	
	@Override
	public String getOutput() {
		return output;
	}
	
	private SimpleResponse createResponse(String results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}
	
	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
	}
	
	private String checkForConditions(RoutingSignatureJson signature, List<SignatureOQESJson> oqes, String stopLightStatus, String jointType, String leadTrade, String processType, String routingType) {
		String oqeName = "";
		String conditionValue = "";
		String conditionName = "";
		boolean routingTypeHasCondition = false;
		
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
		
		
		
		
		// for POST TACK INSP on P2, and TACK on P1, check to see if there is a value for buddy check
		if(routingTypeHasCondition && (processType.equals("P2") && routingType.equalsIgnoreCase("POST TACK INSP") || (processType.equals("P1") && routingType.equalsIgnoreCase("TACK")))) {
			for(SignatureOQESJson oqe : oqes) {
				if(oqe.getName().equals(oqeName)) {
					conditionValue = oqe.getValue();
				}
			}
		}
		 //Special Scenario for WELD INT OR FINAL P2 Routing.  We Still need to get the Signature OQE records for the last good signature.
		//  If one of the OQE records is FINAL_LAYER = YES then we go to FINAL NDT.  Else if there is no FINAL LAYER OQE record then the condition should 
		// be set to FINAL_LAYER_NO in order to stay in the same routing as defined by the state transition table.
		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
		else if(routingType.equalsIgnoreCase("WELD INTERMEDIATE OR FINAL LAYER")) {
			conditionName = "FINAL_LAYER_NO"; //default condition for weld int or final if the oqes are hidden
			for(SignatureOQESJson oqe : oqes) {
				// if there is an intermediate inspection oqe, we grab it here and break out of the loop
				if(oqe.getName().equals("INT_INSPECTION")) { 
					if(oqe.getValue() != null && oqe.getValue().equals("YES")) {
						conditionName = "INSPECTION_REQUIRED";
						break; //break here because if we have inspection required, that is the condition that matters, and we dont want to keep looping through and find a FINAL_LAYER condition
					}
				}
				
				if(oqe.getName().equals("FINAL_LAYER")) {  //FINAL_LAYER OQE found for this signature indicating final layer question was answered
					if(oqe.getValue() != null && oqe.getValue().equals("YES")) {
						conditionName = "FINAL_LAYER_YES";
					}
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
				for(SignatureOQESJson oqe : oqes) {
					if(oqe.getName() !=null && oqe.getName().trim().equals("LAST_LAYER")) {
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
				Query oqeQuery = em.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
				oqeQuery.setParameter("arg1", sigId);
				
				List<SignatureOQES> resultListOqe = oqeQuery.getResultList();
				
				for(SignatureOQES oqe : resultListOqe){
					if(oqe.getName() !=null && oqe.getName().trim().equals("LAST_LAYER")) {
						String lastLayer = oqe.getValue();
						if(lastLayer!=null && lastLayer.equals("YES")){
							conditionName = "FINAL_LAYER=YES";
						}
					}
				}
			
			}
		}
		else if(routingType.equalsIgnoreCase("FIT") && processType.equals("P1")) {
			if(jointType !=null && jointType.equals("WB")) {
				conditionName = "WB";
			}
		}
		else if(routingType.equalsIgnoreCase("REFIT")) { //PMO-1184 Drop 3 added a condition for not new material for REFIT to go to REFIT BASE MATERIAL 5XVT
			SignatureOQESJson previouslyTackedOrWeldedOqe = oqes.stream().filter(oqe -> oqe.getName() != null && oqe.getName().equals("IS_THIS_REFIT")).findFirst().orElse(null);
			SignatureOQESJson newMatMember1Oqe = oqes.stream().filter(oqe -> oqe.getName() != null && oqe.getName().equals("NEW_MATERIAL_MEMBER1")).findFirst().orElse(null);
			SignatureOQESJson newMatMember2Oqe = oqes.stream().filter(oqe -> oqe.getName() != null && oqe.getName().equals("NEW_MATERIAL_MEMBER2")).findFirst().orElse(null);
			
			if(previouslyTackedOrWeldedOqe != null && newMatMember1Oqe != null && newMatMember2Oqe != null) {
				if(previouslyTackedOrWeldedOqe.getValue().equals("YES") && (newMatMember1Oqe.getValue().equals("NO") || newMatMember2Oqe.getValue().equals("NO"))) {
					conditionName = "NOT_NEW_MATERIAL";
				}

			}
		}

		System.out.println("ROUTING TYPE IS: " + routingType);
		System.out.println("CONDITION VALUE IS: " + conditionValue);
		System.out.println("CONDITION NAME IS: " + conditionName);
		
		if(conditionValue.equalsIgnoreCase("YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_NO") || conditionName.equalsIgnoreCase("INSPECTION_REQUIRED")
				|| conditionName.equalsIgnoreCase("FINAL_LAYER=YES") || conditionName.equalsIgnoreCase("FINAL_LAYER=NO") || conditionName.equalsIgnoreCase("RED")
				|| conditionName.equalsIgnoreCase("YELLOW")
				|| conditionName.equalsIgnoreCase("GREEN")
				|| conditionName.equalsIgnoreCase("WB")
			    || conditionName.equalsIgnoreCase("NOT_NEW_MATERIAL")){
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
			nextRouting = "ERROR: Unable to find next routing/state in the state transition table";
//			throw new BadRequestException("Unable to find next routing/state in the state transition table");
		}

		return nextRouting;
	}
}
