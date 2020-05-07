package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingsSummaryJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.query.types.RoutingSummaryQueryTypes;
import com.gdeb.pplscpj.db.model.RoutingsSummary;

public class GetRoutingsSummaryTransactions extends Transaction {
	
	private String output;
	private String xref;
	private String sequence;
	private String sql;

	public GetRoutingsSummaryTransactions(EntityManager em, SessionContext sc, String xref, String sequence, RoutingSummaryQueryTypes rsqt) {
		super(em, sc);
		this.xref = xref;
		this.sequence = sequence;
		this.sql = rsqt.getSQL();
	}

	@Override
	public void execute() {

		Query query = em.createQuery(this.sql);

		query.setParameter("arg1", xref);
		query.setParameter("arg2", sequence);

		List<RoutingsSummary> resultList = query.getResultList();
		List<RoutingsSummaryJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);

	}

	private List<RoutingsSummaryJson> convert(List<RoutingsSummary> results) {
		List<RoutingsSummaryJson> output = new ArrayList<>();
		for (RoutingsSummary signature : results) {
			output.add(new RoutingsSummaryJson(signature));
		}

		return output;
	}

	private SimpleResponse createResponse(List<RoutingsSummaryJson> results) {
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
