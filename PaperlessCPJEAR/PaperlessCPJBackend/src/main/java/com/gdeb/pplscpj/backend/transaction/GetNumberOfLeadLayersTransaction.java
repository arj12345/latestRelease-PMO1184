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

	public GetNumberOfLeadLayersTransaction(EntityManager em, SessionContext sc, String xref) {
		super(em, sc);
		this.xref = xref;
	}

	@Override
	public void execute() {
		//get the related xrefs for the given xref
		
		//filter through the given xrefs to get the layers from F1 SHEET FAB RTI
		String layerxref = "";
		String layerSequence = "";
		//https://ebdtw-dev.ebnet.gdeb.com/rest/shielding/poly/9BQBY/related  

		Query query = em.createQuery(
				"Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'PLY LAYER' and a.kicked = null and a.signType != 'K' order by a.subRoute, a.changeNumber, a.dateTime");
				

		query.setParameter("arg1", layerxref);
		query.setParameter("arg2", layerSequence);

		List<RoutingSignature> resultList = query.getResultList();
		List<List<SignatureOqe>> allSignatureOQes = new ArrayList<>();
		
		for (RoutingSignature rs : resultList) {
			long signatureId = rs.getId();

			// Create query to find all the matching signature OQE records using this
			// foreign key id
			Query signatureOQEQuery = em
					.createQuery("Select a from SignatureOqe a where a.id.signatureId = :arg1 order by a.counter");
			signatureOQEQuery.setParameter("arg1", signatureId);

			List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();
			allSignatureOQes.add(signatureOQEs);
		}
		
		PolySummaryThicknessDataJson polySummaryThicknessDataJson = new PolySummaryThicknessDataJson(allSignatureOQes);
		
		//List<RoutingsSummaryJson> converted = convert(resultList);
		SimpleResponse response = createResponse(polySummaryThicknessDataJson);
		setOutput(response);

	}

	/*private List<RoutingsSummaryJson> convert(List<RoutingsSummary> results) {
		List<RoutingsSummaryJson> output = new ArrayList<>();
		for (RoutingsSummary signature : results) {
			output.add(new RoutingsSummaryJson(signature));
		}

		return output;
	}*/

	private SimpleResponse createResponse(PolySummaryThicknessDataJson results) {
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
