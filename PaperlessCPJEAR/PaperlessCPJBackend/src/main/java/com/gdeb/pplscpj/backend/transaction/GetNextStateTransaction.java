package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.StateTransitionJson;
import com.gdeb.pplscpj.db.model.StateTransition;
import com.gdeb.pplscpj.util.SQLpplscpj;

public class GetNextStateTransaction extends Transaction{

	String currentState;
	String transition;
	private String output;
	
	String getNextState = SQLpplscpj.GET_NEXT_STATE.getSql();
	
	public GetNextStateTransaction(EntityManager em, SessionContext sc, String currentState, String transition) {
		super(em, sc);
		
		this.currentState = currentState;
		this.transition = transition;
	}

	@Override
	public void execute() {
		Query query = em.createNativeQuery(getNextState);
		query.setParameter(1, currentState);
		query.setParameter(2, transition);
		
		List<String> resultList = query.getResultList();
		List<String> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<String> convert(List<String> results) {
		List<String> output = new ArrayList<>();
		for(String stateTransition : results){
			output.add(stateTransition);
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<String> results) {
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
