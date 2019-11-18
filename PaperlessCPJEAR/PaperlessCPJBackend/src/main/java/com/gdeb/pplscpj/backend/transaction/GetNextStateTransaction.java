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
		List<StateTransition> resultList = query.getResultList();
		List<StateTransitionJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<StateTransitionJson> convert(List<StateTransition> results) {
		List<StateTransitionJson> output = new ArrayList<>();
		for(StateTransition stateTransition : results){
			output.add(new StateTransitionJson(stateTransition));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<StateTransitionJson> results) {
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
