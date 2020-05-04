package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.JITOrderStatusJson;
import com.gdeb.pplscpj.backend.json.RoutingsJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.JITOrderStatus;
import com.gdeb.pplscpj.db.model.Routings;
import com.gdeb.pplscpj.util.SQLpplscpj;

public class GetRoutings extends Transaction{

	private String output;
	
//	String getNextState = SQLpplscpj.GET_ALL_JIT_ORDER_STATUS.getSql();
	
	public GetRoutings(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		//Query query = em.createNativeQuery(getNextState);
		
		Query query = em.createQuery("Select a from ROUTINGS a");
		
		List<Routings> resultList = query.getResultList();
		List<RoutingsJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<RoutingsJson> convert(List<Routings> results) {
		List<RoutingsJson> output = new ArrayList<>();
		for(Routings routing : results){
			output.add(new RoutingsJson(routing));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<RoutingsJson> results) {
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
