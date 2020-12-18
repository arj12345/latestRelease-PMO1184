package com.gdeb.pplscpj.backend.transaction;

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
import com.google.common.collect.Lists;

public class getSignaturesForAdminUpdateReworkTransaction extends Transaction{
	
	private String output;
	private String xrefId;
	private String xrefSeq;

	public getSignaturesForAdminUpdateReworkTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
	}

	@Override
	public void execute() {
		Integer xrefSeqInt = Integer.parseInt(xrefSeq);
		
		if(xrefSeq != null && xrefSeqInt == 1) {
			List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList = Lists.newArrayList();
			
			Query query = em.createQuery(
					"Select a from RoutingSignature a, RoutingsDB b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.routing_type order by b.sequence, a.subRoute, a.changeNumber, a.dateTime");
	
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
	
			List<RoutingSignature> resultList = query.getResultList();
	
			for (RoutingSignature rs : resultList) {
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
			
			String pastSeq = "0" + Integer.toString(pastSequenceInt);
			
			Query query = em.createQuery(
					"Select a from RoutingSignature a, RoutingsDB b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.routing_type order by b.sequence, a.subRoute, a.changeNumber, a.dateTime");
	
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			
			Query queryPrev = em.createQuery(
					"Select a from RoutingSignature a, RoutingsDB b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.routing_type order by b.sequence, a.subRoute, a.changeNumber, a.dateTime");
	
			queryPrev.setParameter("arg1", xrefId);
			queryPrev.setParameter("arg2", pastSeq);
	
			List<RoutingSignature> resultList = query.getResultList();
			List<RoutingSignature> prevSeqResultList = query.getResultList();
			List<RoutingSignature> combinedList = combineMissingRoutings(resultList, prevSeqResultList);
			//Sort here
			//Collections.sort(combinedList, RoutingSignatureComparator<RoutingSignature>);
			
			List<RoutingSignature> sortedSignatureList = Lists.newArrayList();
	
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
