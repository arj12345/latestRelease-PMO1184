package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingsJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.UsefulInfoJson;
import com.gdeb.pplscpj.db.model.RoutingsDB;
import com.gdeb.pplscpj.db.model.UsefulInfo;

public class GetUsefulInfoTransaction extends Transaction {
	
	private final String USEFUL_INFO_QUERY = "SELECT A FROM UsefulInfo A";
	private String output;
		
	public GetUsefulInfoTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(USEFUL_INFO_QUERY);
		
		List<UsefulInfo> resultList = query.getResultList();
		List<UsefulInfoJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<UsefulInfoJson> convert(List<UsefulInfo> results) {
		List<UsefulInfoJson> output = new ArrayList<>();
		for(UsefulInfo result : results){
			output.add(new UsefulInfoJson(result));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<UsefulInfoJson> results) {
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
