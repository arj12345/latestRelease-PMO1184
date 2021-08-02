package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.FillerOqeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesAndFillersJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.RoutingSignature;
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
					"Select a from RoutingSignature a, RoutingsDB b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.routing_type and a.kicked = null order by b.sequence, a.subRoute, a.changeNumber, a.dateTime");
	
			
			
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
					"Select a from RoutingSignature a, RoutingsDB b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.routing_type and a.kicked = null order by b.sequence, a.subRoute, a.changeNumber, a.dateTime");

			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			
			Query queryPrev = em.createQuery(
					"Select a from RoutingSignature a, RoutingsDB b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.routing_type and a.kicked = null and a.signType != 'K' order by b.sequence, a.subRoute, a.changeNumber, a.dateTime");
	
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
						"Select a.sequence from RoutingsDB a where a.routing_type = :arg1 and a.process_type = :arg2");
		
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
			
			SimpleResponse response = createResponse(signsWithOQEsFillersList);
			setOutput(response);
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
