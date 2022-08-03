package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AuthorizationJson;
import com.gdeb.pplscpj.backend.json.GetValidationsResponse;
import com.gdeb.pplscpj.backend.json.RoutingsSummaryJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Authorization;
import com.gdeb.pplscpj.db.model.RoutingsSummary;

public class GetRequiredValidationsTransaction extends Transaction{

	private String output;
	String processType;
	String routingType;
	
	
	public GetRequiredValidationsTransaction(EntityManager em, SessionContext sc, String processType, String routingType) {
		super(em, sc);
		this.processType = processType;
		this.routingType = routingType;
	}

	@Override
	public void execute() {
		
		Query authQuery = em.createQuery(
				"Select a from Authorization a where a.id.action = :arg1 and a.id.processType = :arg2");

		authQuery.setParameter("arg1", routingType);
		authQuery.setParameter("arg2", processType);
		
		List<Authorization> resultList = authQuery.getResultList();
		
		List<AuthorizationJson> converted = convert(resultList);
		
		List<AuthorizationJson> recordsWithValidation = new ArrayList<>();
		
		for(AuthorizationJson authRecord : converted) {
			if(authRecord.getValidationChecks() != null && !authRecord.getValidationChecks().isEmpty()) {
				recordsWithValidation.add(authRecord);
			}
		}
		
		SimpleResponse response = createResponse(recordsWithValidation);
		setOutput(response);
		
	}
	
	private List<AuthorizationJson> convert(List<Authorization> results) {
		List<AuthorizationJson> output = new ArrayList<>();
		for (Authorization signature : results) {
			output.add(new AuthorizationJson(signature));
		}

		return output;
	}

	private SimpleResponse createResponse(List<AuthorizationJson> results) {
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
