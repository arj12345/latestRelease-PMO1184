package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.StateTransition;
import com.gdeb.pplscpj.db.model.StateTransitionPK;

public class StateTransitionJson {
	private String processType;
	private String currentRoutingType;
	private String nextRoutingType;
	private String action;
	private String condition;
	private String kickReason;

	public StateTransitionJson(StateTransition jpa) {
		StateTransitionPK pk = jpa.getId();
		this.processType = pk.getProcessType();
		this.currentRoutingType = pk.getCurrentRoutingType();
		this.nextRoutingType = pk.getNextRoutingType();

		this.action = jpa.getAction();
		this.condition = jpa.getCondition();
		this.kickReason = jpa.getKickReason();
	}

	/**
	 * @return the processType
	 */
	public String getProcessType() {
		return processType;
	}

	/**
	 * @param processType the processType to set
	 */
	public void setProcessType(String processType) {
		this.processType = processType;
	}

	/**
	 * @return the currentRoutingType
	 */
	public String getCurrentRoutingType() {
		return currentRoutingType;
	}

	/**
	 * @param currentRoutingType the currentRoutingType to set
	 */
	public void setCurrentRoutingType(String currentRoutingType) {
		this.currentRoutingType = currentRoutingType;
	}

	/**
	 * @return the nextRoutingType
	 */
	public String getNextRoutingType() {
		return nextRoutingType;
	}

	/**
	 * @param nextRoutingType the nextRoutingType to set
	 */
	public void setNextRoutingType(String nextRoutingType) {
		this.nextRoutingType = nextRoutingType;
	}

	/**
	 * @return the action
	 */
	public String getAction() {
		return action;
	}

	/**
	 * @param action the action to set
	 */
	public void setAction(String action) {
		this.action = action;
	}

	/**
	 * @return the condition
	 */
	public String getCondition() {
		return condition;
	}

	/**
	 * @param condition the condition to set
	 */
	public void setCondition(String condition) {
		this.condition = condition;
	}

	/**
	 * @return the kickReason
	 */
	public String getKickReason() {
		return kickReason;
	}

	/**
	 * @param kickReason the kickReason to set
	 */
	public void setKickReason(String kickReason) {
		this.kickReason = kickReason;
	}

}
