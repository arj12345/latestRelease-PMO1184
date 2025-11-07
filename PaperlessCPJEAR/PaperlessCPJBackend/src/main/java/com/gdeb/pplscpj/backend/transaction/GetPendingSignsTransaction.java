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

public class GetPendingSignsTransaction extends Transaction {

	private String output;
	private String xrefId;
	private String xrefSeq;

	public GetPendingSignsTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(
				"Select a from RoutingSignature a, Routing b, OverallData c where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and a.xrefId = c.xrefId and b.id.processType = c.processType and a.pending = 'P' order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");


		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);

		List<RoutingSignature> resultList = query.getResultList();

		List<RoutingSignatureJson> converted = convert(resultList);

		SimpleResponse response = createResponse(converted);

		setOutput(response);
	}

	private List<RoutingSignatureJson> convert(List<RoutingSignature> results) {
		List<RoutingSignatureJson> output = new ArrayList<>();
		for (RoutingSignature signature : results) {
			output.add(new RoutingSignatureJson(signature));
		}

		return output;
	}

	@Override
	public String getOutput() {
		return output;
	}

	private SimpleResponse createResponse(List<RoutingSignatureJson> results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}
}
