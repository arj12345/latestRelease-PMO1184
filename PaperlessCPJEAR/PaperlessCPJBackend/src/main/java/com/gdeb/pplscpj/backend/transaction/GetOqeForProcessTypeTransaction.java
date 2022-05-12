package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingTypeOqeJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;

public class GetOqeForProcessTypeTransaction extends Transaction{
	private String output;
	private String processType;

	public GetOqeForProcessTypeTransaction(EntityManager em, SessionContext sc, String processType) {
		super(em, sc);
		this.processType = processType;
	}

	@Override
	public void execute() {

		//Query query = em.createQuery("Select a from RoutingTypeOqe a, Routing b where a.id.processType = :arg1 and a.id.routingType = b.id.routingType order by b.routingOrder, b.routingOrderSecondary, a.oqeOrder");

		Query query = em.createQuery("Select a from RoutingTypeOqe a where a.id.processType = :arg1 order by a.id.oqe");

		
		query.setParameter("arg1", processType);

		List<RoutingTypeOqe> resultList = query.getResultList();
		List<RoutingTypeOqeJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);

	}

	private List<RoutingTypeOqeJson> convert(List<RoutingTypeOqe> results) {
		List<RoutingTypeOqeJson> output = new ArrayList<>();
		for (RoutingTypeOqe routingType : results) {
			output.add(new RoutingTypeOqeJson(routingType));
		}

		return output;
	}

	private SimpleResponse createResponse(List<RoutingTypeOqeJson>  results) {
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
