package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.PolySummaryThicknessDataJson;
import com.gdeb.pplscpj.backend.json.RoutingsSummaryJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.SignatureOqe;

public class GetNumberOfLeadLayersTransaction extends Transaction {

	private String output;
	private String xref;
	private String sequence;

	public GetNumberOfLeadLayersTransaction(EntityManager em, SessionContext sc, String xref, String sequence) {
		super(em, sc);
		this.xref = xref;
		this.sequence = sequence;
	}

	@Override
	public void execute() {
		//get the related xrefs for the given xref
		
		Query query = em.createQuery(
				"Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'SHEET FAB RTI' and a.kicked = null and a.signType != 'K' order by a.subRoute, a.changeNumber, a.dateTime");
				

		query.setParameter("arg1", xref);
		query.setParameter("arg2", sequence);

		List<RoutingSignature> resultList = query.getResultList();
		//List<List<SignatureOqe>> allSignatureOQes = new ArrayList<>();
		
		
		//from the SHEET FAB RTI routing get the NUMBER_OF_LAYERS OQE and return its value.
		int numberOfLayers = 0;
		for (RoutingSignature rs : resultList) {
			long signatureId = rs.getId();

			// Create query to find all the matching signature OQE records using this
			// foreign key id
			Query signatureOQEQuery = em
					.createQuery("Select a from SignatureOqe a where a.id.signatureId = :arg1 order by a.counter");
			signatureOQEQuery.setParameter("arg1", signatureId);

			List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();
			for(SignatureOqe signatureOqe : signatureOQEs) {
				if(signatureOqe.getId().getName().contentEquals("NUMBER_OF_LAYERS")) {
					String numberOfLayersString = signatureOqe.getValue();
					if(numberOfLayersString != null) {
						numberOfLayers = Integer.parseInt(numberOfLayersString);
					}
				}
			}
			//allSignatureOQes.add(signatureOQEs);
		}
		
		SimpleResponse response = createResponse(numberOfLayers);
		setOutput(response);

	}

	/*private List<RoutingsSummaryJson> convert(List<RoutingsSummary> results) {
		List<RoutingsSummaryJson> output = new ArrayList<>();
		for (RoutingsSummary signature : results) {
			output.add(new RoutingsSummaryJson(signature));
		}

		return output;
	}*/

	private SimpleResponse createResponse(int results) {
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
