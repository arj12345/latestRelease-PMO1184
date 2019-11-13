package com.gdeb.pplscpj.db.model;

import java.io.Serializable;

import javax.persistence.*;


/**
 * The persistent class for the STATE_TRANSITION database table.
 * 
 */
@Entity
@Table(name="STATE_TRANSITION")
@NamedQuery(name="StateTransition.findAll", query="SELECT s FROM StateTransition s")
public class StateTransition implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private StateTransitionPK id;

	@Column(name="NEW_STATE")
	private String newState;

	public StateTransition() {
	}

	public StateTransitionPK getId() {
		return this.id;
	}

	public void setId(StateTransitionPK id) {
		this.id = id;
	}

	public String getNewState() {
		return this.newState;
	}

	public void setNewState(String newState) {
		this.newState = newState;
	}

}