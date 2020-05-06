package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingsSummaryJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingsSummary;

public class GetRoutingsSummaryTransactions extends Transaction{
	
	private final String ROUTINGS_SUMMARY_QUERY = "Select a from RoutingsSummary a where a.xrefID = :arg1 and a.xrefSequence = :arg2 order by a.creationDate";
//	private final String ROUTINGS_SUMMARY_QUERY = "SELECT A FROM ROUTINGSSUMMARY A WHERE A.XREFID = :ARG1 AND A.XREFSEQUENCE = :ARG2 ORDER BY A.CREATIONDATE";

    private String output;
    private String xref;
    private String sequence;
	
	public GetRoutingsSummaryTransactions(EntityManager em, SessionContext sc, String xref, String sequence) {
		super(em, sc);
		this.xref = xref;
		this.sequence = sequence;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(ROUTINGS_SUMMARY_QUERY);
		
		query.setParameter("arg1", xref);
		query.setParameter("arg2", sequence);
		
		List<RoutingsSummary> resultList = query.getResultList();
		List<RoutingsSummaryJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<RoutingsSummaryJson> convert(List<RoutingsSummary> results) {
		List<RoutingsSummaryJson> output = new ArrayList<>();
		for(RoutingsSummary signature : results){
			output.add(new RoutingsSummaryJson(signature));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<RoutingsSummaryJson> results) {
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
