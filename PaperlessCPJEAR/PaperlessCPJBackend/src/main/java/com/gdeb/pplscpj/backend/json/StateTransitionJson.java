package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.StateTransition;
import com.gdeb.pplscpj.db.model.StateTransitionPK;

public class StateTransitionJson {
	private String initialState;
	private String transition;
	private String newState;
	
	public StateTransitionJson(StateTransition jpa) {
		StateTransitionPK pk = jpa.getId();
		this.initialState = pk.getInitialState();
		this.transition = pk.getTransition();
		this.newState = jpa.getNewState();
	}

	public String getInitialState() {
		return initialState;
	}

	public void setInitialState(String initialState) {
		this.initialState = initialState;
	}

	public String getTransition() {
		return transition;
	}

	public void setTransition(String transition) {
		this.transition = transition;
	}

	public String getNewState() {
		return newState;
	}

	public void setNewState(String newState) {
		this.newState = newState;
	}
	

}
