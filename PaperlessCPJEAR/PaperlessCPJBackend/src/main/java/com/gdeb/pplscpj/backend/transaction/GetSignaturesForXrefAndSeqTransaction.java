package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.FillerOqeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesAndFillersJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.google.common.collect.Lists;

public class GetSignaturesForXrefAndSeqTransaction extends Transaction {

	private String output;
	private String xrefId;
	private String xrefSeq;

	public GetSignaturesForXrefAndSeqTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
	}

	@Override
	public void execute() {

		Query query = em.createQuery(
				"Select a from RoutingSignature a, Routing b, OverallData c where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and a.xrefId = c.xrefId and b.id.processType = c.processType order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");

		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);

		List<RoutingSignature> resultList = query.getResultList();

		List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList = Lists.newArrayList();

		for (RoutingSignature rs : resultList) {
			long signatureId = rs.getId();

//			System.out.println("Signature ID=" + signatureId);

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
			
			// Create query to find all the matching signature Filler records using this
			// foreign key id
			Query signatureOQESQuery = em
					.createQuery("Select a from SignatureOQES a where a.id.signatureId = :arg1 order by a.id.counter1");
			signatureOQESQuery.setParameter("arg1", signatureId);

			List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();

			List<FillerOqe> signatureFillers = signatureFillerQuery.getResultList();
			
			List<SignatureOQES> signatureOQES = signatureOQESQuery.getResultList();


//			for (SignatureOqe signOQE : signatureOQEs) {
//				System.out.println(signOQE.toString());
//			}
//
//			for (FillerOqe signFillers : signatureFillers) {
//				System.out.println(signFillers.toString());
//			}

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
