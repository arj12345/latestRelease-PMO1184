package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.FillerOqePK;

public class AdminUpdateRecordJson {

	private String id;
	private String signType;   //Prev or Kick from AU
	private String routingType;  
	private String condition;    //Special Condition like P2 Grade-A
	
	/**
	 * @param id
	 * @param signType
	 * @param routingType
	 * @param condition
	 */
	public AdminUpdateRecordJson(String id, String signType, String routingType, String condition) {
		this.id = id;
		this.signType = signType;
		this.routingType = routingType;
		this.condition = condition;
	}

	/**
	 * @return the id
	 */
	public String getId() {
		return id;
	}

	/**
	 * @param id the id to set
	 */
	public void setId(String id) {
		this.id = id;
	}

	/**
	 * @return the signType
	 */
	public String getSignType() {
		return signType;
	}

	/**
	 * @param signType the signType to set
	 */
	public void setSignType(String signType) {
		this.signType = signType;
	}

	/**
	 * @return the routingType
	 */
	public String getRoutingType() {
		return routingType;
	}

	/**
	 * @param routingType the routingType to set
	 */
	public void setRoutingType(String routingType) {
		this.routingType = routingType;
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
}

	