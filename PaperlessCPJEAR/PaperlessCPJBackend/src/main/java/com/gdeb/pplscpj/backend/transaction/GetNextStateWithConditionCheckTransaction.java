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
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesFillersAndProcessTypeJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.util.RoutingSignatureWithProcessTypeComparator;
import com.gdeb.pplscpj.util.RoutingSignatureWithRoutingNumber;
import com.google.common.collect.Lists;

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
		
		SignatureWithOqesFillersAndProcessTypeJson lastPrev = getLastPrevFromSortedList(signatures);
		
		RoutingSignatureJson signature = lastPrev.getSignature();
		String processType = lastPrev.getProcessType();
		String routingType = signature.getRoutingType();
		String signType = signature.getSignType();	
		List<SignatureOqeJson> oqes = lastPrev.getOqes();
		
		String condition = checkForConditions(signature, oqes);
		String nextRouting = getNextRouting(routingType, processType, signType, condition);
		
		SimpleResponse response = createResponse(nextRouting);
		
		setOutput(response);
		
	}
	
	private SignatureWithOqesFillersAndProcessTypeJson getLastPrevFromSortedList(List<SignatureWithOqesFillersAndProcessTypeJson> signatures) {
		List<SignatureWithOqesFillersAndProcessTypeJson> comparableList = Lists.newArrayList();
		
		for(SignatureWithOqesFillersAndProcessTypeJson sigObject : signatures) {
			RoutingSignatureJson signature = sigObject.getSignature();
			String routingType = signature.getRoutingType();
			String processType = sigObject.getProcessType();
			BigDecimal routingNumber = null;
			
			Query routingNumberQuery = em.createQuery(
					"Select a.routingOrder from Routing a where a.id.routingType = :arg1 and a.id.processType = :arg2");
	
			routingNumberQuery.setParameter("arg1", routingType);
			routingNumberQuery.setParameter("arg2", processType);
			List<BigDecimal> routingNumberResultList = routingNumberQuery.getResultList();
			
			for(BigDecimal routingNum : routingNumberResultList) {
				routingNumber = routingNum;
			}
			
			sigObject.setRoutingNumber(routingNumber);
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
	
	private String checkForConditions(RoutingSignatureJson signature, List<SignatureOqeJson> oqes) {
		String oqeName = "";
		String conditionValue = "";
		String conditionName = "";
		boolean routingTypeHasCondition = false;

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
			for(SignatureOqeJson oqe : oqes) {
				if(oqe.getId().getName().equals(oqeName)) {
					conditionValue = oqe.getValue();
				}
			}
		}
		
		
		 //Special Scenario for WELD INT OR FINAL P2 Routing.  We Still need to get the Signature OQE records for the last good signature.
		//  If one of the OQE records is FINAL_LAYER = YES then we go to FINAL NDT.  Else if there is no FINAL LAYER OQE record then the condition should 
		// be set to FINAL_LAYER_NO in order to stay in the same routing as defined by the state transition table.
		else if(routingType.equalsIgnoreCase("WELD INT OR FINAL")) {
			conditionName = "FINAL_LAYER_NO";
			for(SignatureOqeJson oqe : oqes) {
				if(oqe.getId().getName().equals("FINAL_LAYER")) {  //FINAL_LAYER OQE found for this signature indicating that it can only be YES.
					conditionName = "FINAL_LAYER_YES";
				}
			}
		}
		
		
		System.out.println("ROUTING TYPE IS: " + routingType);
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

		if (nextRoutingList != null && nextRoutingList.size() > 0) {
			nextRouting = nextRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find next routing/state in the state transition table");
		}

		return nextRouting;
	}
}
