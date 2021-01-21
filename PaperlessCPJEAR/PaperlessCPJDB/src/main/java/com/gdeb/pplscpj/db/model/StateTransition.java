package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the STATE_TRANSITION database table.
 * 
 */
@Entity
@Table(name="STATE_TRANSITION", schema="PPLSCPJ")
@NamedQuery(name="StateTransition.findAll", query="SELECT s FROM StateTransition s")
public class StateTransition implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private StateTransitionPK id;

	@Column(name="\"ACTION\"")
	private String action;

	private String condition;

	@Column(name="KICK_REASON")
	private String kickReason;

	public StateTransition() {
	}

	public StateTransitionPK getId() {
		return this.id;
	}

	public void setId(StateTransitionPK id) {
		this.id = id;
	}

	public String getAction() {
		return this.action;
	}

	public void setAction(String action) {
		this.action = action;
	}

	public String getCondition() {
		return this.condition;
	}

	public void setCondition(String condition) {
		this.condition = condition;
	}

	public String getKickReason() {
		return this.kickReason;
	}

	public void setKickReason(String kickReason) {
		this.kickReason = kickReason;
	}

	@Override
	public String toString() {
		return "StateTransition [id=" + id.toString() + ", action=" + action + ", condition=" + condition + ", kickReason="
				+ kickReason + "]";
	}

}