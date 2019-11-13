package com.gdeb.pplscpj.db.model;

import java.io.Serializable;

import javax.persistence.*;

/**
 * The primary key class for the STATE_TRANSITION database table.
 * 
 */
@Embeddable
public class StateTransitionPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="INITIAL_STATE")
	private String initialState;

	private String transition;

	public StateTransitionPK() {
	}
	public String getInitialState() {
		return this.initialState;
	}
	public void setInitialState(String initialState) {
		this.initialState = initialState;
	}
	public String getTransition() {
		return this.transition;
	}
	public void setTransition(String transition) {
		this.transition = transition;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof StateTransitionPK)) {
			return false;
		}
		StateTransitionPK castOther = (StateTransitionPK)other;
		return 
			this.initialState.equals(castOther.initialState)
			&& this.transition.equals(castOther.transition);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.initialState.hashCode();
		hash = hash * prime + this.transition.hashCode();
		
		return hash;
	}
}