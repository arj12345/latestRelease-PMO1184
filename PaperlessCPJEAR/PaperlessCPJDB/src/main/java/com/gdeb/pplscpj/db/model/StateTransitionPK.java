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

	@Column(name="PROCESS_TYPE")
	private String processType;

	@Column(name="CURRENT_ROUTING_TYPE")
	private String currentRoutingType;

	@Column(name="NEXT_ROUTING_TYPE")
	private String nextRoutingType;

	public StateTransitionPK() {
	}
	public String getProcessType() {
		return this.processType;
	}
	public void setProcessType(String processType) {
		this.processType = processType;
	}
	public String getCurrentRoutingType() {
		return this.currentRoutingType;
	}
	public void setCurrentRoutingType(String currentRoutingType) {
		this.currentRoutingType = currentRoutingType;
	}
	public String getNextRoutingType() {
		return this.nextRoutingType;
	}
	public void setNextRoutingType(String nextRoutingType) {
		this.nextRoutingType = nextRoutingType;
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
			this.processType.equals(castOther.processType)
			&& this.currentRoutingType.equals(castOther.currentRoutingType)
			&& this.nextRoutingType.equals(castOther.nextRoutingType);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.processType.hashCode();
		hash = hash * prime + this.currentRoutingType.hashCode();
		hash = hash * prime + this.nextRoutingType.hashCode();
		
		return hash;
	}
	@Override
	public String toString() {
		return "StateTransitionPK [processType=" + processType + ", currentRoutingType=" + currentRoutingType
				+ ", nextRoutingType=" + nextRoutingType + "]";
	}
}