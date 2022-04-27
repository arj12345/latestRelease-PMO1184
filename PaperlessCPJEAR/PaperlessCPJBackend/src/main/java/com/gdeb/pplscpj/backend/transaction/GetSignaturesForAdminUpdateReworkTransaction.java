package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.FillerOqeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesAndFillersJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.gdeb.pplscpj.util.RoutingSignatureComparator;
import com.gdeb.pplscpj.util.RoutingSignatureWithRoutingNumber;
import com.google.common.collect.Lists;

public class GetSignaturesForAdminUpdateReworkTransaction extends Transaction{
	
	private String output;
	private String xrefId;
	private String xrefSeq;
	private String processType;

	public GetSignaturesForAdminUpdateReworkTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String processType) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
	}

	@Override
	public void execute() {
		Integer xrefSeqInt = Integer.parseInt(xrefSeq);
		
		if(xrefSeq != null && xrefSeqInt == 1) {
			List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList = Lists.newArrayList();
			
			Query query = em.createQuery(
					"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and b.id.processType = :arg3 and a.kicked = null order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");
	
			
			
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			query.setParameter("arg3", processType);
	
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
	
				Query signatureOQESQuery = em
						.createQuery("Select a from SignatureOQES a where a.id.signatureId = :arg1 order by a.id.counter1");
				signatureOQESQuery.setParameter("arg1", signatureId);

				List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();

				List<FillerOqe> signatureFillers = signatureFillerQuery.getResultList();
				
				List<SignatureOQES> signatureOQES = signatureOQESQuery.getResultList();


//				for (SignatureOqe signOQE : signatureOQEs) {
//					System.out.println(signOQE.toString());
//				}
	//
//				for (FillerOqe signFillers : signatureFillers) {
//					System.out.println(signFillers.toString());
//				}

				List<SignatureOqeJson> convertedSignatureOQE = convertSignatureOQE(signatureOQEs);
				List<FillerOqeJson> convertedSignatureFiller = convertSignatureFiller(signatureFillers);
				List<SignatureOQESJson> convertedSignatureOQES = convertSignatureOQES(signatureOQES);

				
				SignatureWithOqesAndFillersJson signatureWithOQEsAndFillers = new SignatureWithOqesAndFillersJson(
						new RoutingSignatureJson(rs), convertedSignatureOQE, convertedSignatureFiller, convertedSignatureOQES);
	
				signsWithOQEsFillersList.add(signatureWithOQEsAndFillers);
			}
			
			SimpleResponse response = createResponse(signsWithOQEsFillersList);
			setOutput(response);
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
					"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and b.id.processType = :arg3 and a.kicked = null order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");

			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			query.setParameter("arg3", processType);
			
			Query queryPrev = em.createQuery(
					"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and b.id.processType = :arg3 and a.kicked = null and a.signType != 'K' order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");
	
			queryPrev.setParameter("arg1", xrefId);
			queryPrev.setParameter("arg2", pastSeq);
			queryPrev.setParameter("arg3", processType);
	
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
				BigDecimal secondaryRoutingNumber = null;
				
				System.out.println("Querying routing table for " + routingType + " and " + processType);
				
				Query routingNumberQuery = em.createQuery(
						"Select a from Routing a where a.id.routingType = :arg1 and a.id.processType = :arg2");
		
				routingNumberQuery.setParameter("arg1", routingType);
				routingNumberQuery.setParameter("arg2", processType);
				List<Routing> routingResultList = routingNumberQuery.getResultList();
				
				System.out.println("Returned " + routingResultList.size() + " results");
				
				
				
				for(Routing routing : routingResultList) {
					routingNumber = routing.getRoutingOrder();
					secondaryRoutingNumber = routing.getRoutingOrderSecondary();
					
					System.out.println("ROUTING IS " + routing);
					System.out.println("ROUTING NUMBER IS " + routingNumber);
				}
				
			
				
				RoutingSignatureWithRoutingNumber signatureWithNumber = new RoutingSignatureWithRoutingNumber(sig, routingNumber, secondaryRoutingNumber);
				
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
	
				Query signatureOQESQuery = em
						.createQuery("Select a from SignatureOQES a where a.id.signatureId = :arg1 order by a.id.counter1");
				signatureOQESQuery.setParameter("arg1", signatureId);

				List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();

				List<FillerOqe> signatureFillers = signatureFillerQuery.getResultList();
				
				List<SignatureOQES> signatureOQES = signatureOQESQuery.getResultList();


//				for (SignatureOqe signOQE : signatureOQEs) {
//					System.out.println(signOQE.toString());
//				}
	//
//				for (FillerOqe signFillers : signatureFillers) {
//					System.out.println(signFillers.toString());
//				}

				List<SignatureOqeJson> convertedSignatureOQE = convertSignatureOQE(signatureOQEs);
				List<FillerOqeJson> convertedSignatureFiller = convertSignatureFiller(signatureFillers);
				List<SignatureOQESJson> convertedSignatureOQES = convertSignatureOQES(signatureOQES);

				
				SignatureWithOqesAndFillersJson signatureWithOQEsAndFillers = new SignatureWithOqesAndFillersJson(
						new RoutingSignatureJson(rs), convertedSignatureOQE, convertedSignatureFiller, convertedSignatureOQES);
	
				signsWithOQEsFillersList.add(signatureWithOQEsAndFillers);
				
			}
			
			//Filter down to the applicable routings from the list. Checking for conditional OQE and seeing if optional routings apply, if not, remove them.
			
			List<SignatureWithOqesAndFillersJson> listWithNonApplicableRemoved = removeNonApplicableRoutings(signsWithOQEsFillersList);
			
			SimpleResponse response = createResponse(listWithNonApplicableRemoved);
			setOutput(response);
		}
		
		

	}
	
	private List<SignatureWithOqesAndFillersJson> removeNonApplicableRoutings(List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList){
		//List<String> routingsToRemove = new ArrayList<>();
		List<SignatureWithOqesAndFillersJson> signaturesToRemove = new ArrayList<>();
		
		for(SignatureWithOqesAndFillersJson sig : signsWithOQEsFillersList) {
			RoutingSignatureJson signature = sig.getSignature();
			
			HashMap<String, String> conditionAndValue = checkForConditionAndValue(signature, sig.getOqes());

			for(String conditionName : conditionAndValue.keySet()) {
				String conditionValue = conditionAndValue.get(conditionName);
				//System.out.println("Condition name " + conditionName);
				//System.out.println("Condition value " + conditionValue);
				if(conditionValue.equals("NO")) {
					String nextRouting = getNextRouting(signature.getRoutingType(), processType, "S", conditionName);
					//routingsToRemove.add(nextRouting);
					for(SignatureWithOqesAndFillersJson sign : signsWithOQEsFillersList) {
						//System.out.println("comparing " + sign.getSignature().getRoutingType().trim() + " to " + nextRouting.trim());
						if(sign.getSignature().getRoutingType().trim().equals(nextRouting.trim())) {
							//System.out.println("FOUND A MATCH");
							signaturesToRemove.add(sign);
						}
					}
				}
			}
		}
		
		for(SignatureWithOqesAndFillersJson test : signaturesToRemove) {
			System.out.println(test.getSignature().getRoutingType());
		}
		
		signsWithOQEsFillersList.removeAll(signaturesToRemove);
		
		return signsWithOQEsFillersList;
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
	
	/**
	 * @param signature
	 * @param oqes
	 * @return
	 */
	private HashMap<String, String> checkForConditionAndValue(RoutingSignatureJson signature, List<SignatureOqeJson> oqes) {
		String oqeName = "";
		String conditionValue = "";
		String conditionName = "";
		boolean routingTypeHasCondition = false;

		HashMap<String, String> conditionAndValue = new HashMap<>();
		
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
//		else if(routingType.equalsIgnoreCase("WELD INT OR FINAL")) {
//			conditionName = "FINAL_LAYER_NO";
//			for(SignatureOqeJson oqe : oqes) {
//				if(oqe.getId().getName().equals("FINAL_LAYER")) {  //FINAL_LAYER OQE found for this signature indicating that it can only be YES.
//					conditionName = "FINAL_LAYER_YES";
//				}
//			}
//		}
		
		
		System.out.println("ROUTING TYPE IS: " + routingType);
		System.out.println("CONDITION VALUE IS: " + conditionValue);
		System.out.println("CONDITION NAME IS: " + conditionName);
		
		if(conditionValue.equalsIgnoreCase("YES")) {// || conditionName.equalsIgnoreCase("FINAL_LAYER_YES") || conditionName.equalsIgnoreCase("FINAL_LAYER_NO")) {
			conditionAndValue.put(conditionName, "YES");
			return conditionAndValue;
		}
		else if(conditionValue.equalsIgnoreCase("NO")){
			conditionAndValue.put(conditionName, "NO");
			return conditionAndValue;
		}
		else {
			conditionAndValue.put("NONE", "NONE");
			return conditionAndValue;
		}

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
			if(routing.getRoutingType().equals(previousRouting.getRoutingType()) //&& routing.getChangeNumber().equals(previousRouting.getChangeNumber()) 
					&& subRoutesMatch(routing, previousRouting)) {
				if(!routing.getRoutingType().equals("WELD INT OR FINAL")) {
					if(routing.getRoutingType().equals("PIP TRADE RTI") || routing.getRoutingType().equals("BURN JS RTI") || routing.getRoutingType().equals("CAULK JS RTI")) { //special case for PIP TRADE RTI to check on change number since it is the only case (so far) that has multiple signs of the same routing name with no subroutes
						if(routing.getChangeNumber().equals(previousRouting.getChangeNumber())){
							previousRouting = routing;
						}
						else {
							filteredList.add(previousRouting);
							previousRouting = routing;
						}
					}
					else {
						previousRouting = routing;
					}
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
	
	private List<RoutingSignatureJson> convert(List<RoutingSignature> results) {
		List<RoutingSignatureJson> output = new ArrayList<>();
		for (RoutingSignature signature : results) {
			output.add(new RoutingSignatureJson(signature));
		}

		return output;
	}

	private List<SignatureOqeJson> convertSignatureOQE(List<SignatureOqe> results) {
		List<SignatureOqeJson> output = new ArrayList<>();
		for (SignatureOqe signatureOQE : results) {
			output.add(new SignatureOqeJson(signatureOQE));
		}

		return output;
	}
	
	private List<FillerOqeJson> convertSignatureFiller(List<FillerOqe> results) {
		List<FillerOqeJson> output = new ArrayList<>();
		for (FillerOqe signatureFiller : results) {
			output.add(new FillerOqeJson(signatureFiller));
		}
		
		return output;
	}
	
	private List<SignatureOQESJson> convertSignatureOQES(List<SignatureOQES> results) {
		List<SignatureOQESJson> output = new ArrayList<>();
		for (SignatureOQES s : results) {
			output.add(new SignatureOQESJson(s));
		}
		
		return output;
	}


	private SimpleResponse createResponse(List<SignatureWithOqesAndFillersJson> results) {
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
