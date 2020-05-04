package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;

public class GetSignaturesForXrefAndSeqTransaction extends Transaction{

    private String output;
    private String xref;
    private String sequence;
	
	public GetSignaturesForXrefAndSeqTransaction(EntityManager em, SessionContext sc, String xref, String sequence) {
		super(em, sc);
		this.xref = xref;
		this.sequence = sequence;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery("Select a from RoutingSignature a where a.xref = :arg1 and a.sequence = :arg2 order by a.dateTime");
		
		query.setParameter("arg1", xref);
		query.setParameter("arg2", sequence);
		
		List<RoutingSignature> resultList = query.getResultList();
		List<RoutingSignatureJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<RoutingSignatureJson> convert(List<RoutingSignature> results) {
		List<RoutingSignatureJson> output = new ArrayList<>();
		for(RoutingSignature signature : results){
			output.add(new RoutingSignatureJson(signature));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<RoutingSignatureJson> results) {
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
