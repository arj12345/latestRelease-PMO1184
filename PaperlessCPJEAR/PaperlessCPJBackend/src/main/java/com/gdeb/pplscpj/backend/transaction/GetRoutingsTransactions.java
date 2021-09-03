package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingsDB;


public class GetRoutingsTransactions extends Transaction{
	
	private final String ROUTINGS_QUERY = "SELECT A FROM RoutingsDB A";
	private String output;
		
	public GetRoutingsTransactions(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(ROUTINGS_QUERY);
		
		List<Routing> resultList = query.getResultList();
		List<RoutingJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<RoutingJson> convert(List<Routing> results) {
		List<RoutingJson> output = new ArrayList<>();
		for(Routing routing : results){
			output.add(new RoutingJson(routing));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<RoutingJson> results) {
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
