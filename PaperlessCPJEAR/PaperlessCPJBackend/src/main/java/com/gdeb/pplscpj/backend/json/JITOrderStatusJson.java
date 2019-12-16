package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.JITOrderStatus;
import com.gdeb.pplscpj.db.model.JITOrderStatusPK;
import com.gdeb.pplscpj.db.model.MmapJointHull;
import com.gdeb.pplscpj.db.model.MmapJointHullPK;

public class JITOrderStatusJson {

	private String activityOrCC;
	private String initTime;
	private String partNumber;
	
	private String order_nbr;
	private String execution_completed;
	private String completed_time;
	private String comments;

	public JITOrderStatusJson(JITOrderStatus jpa) {
		JITOrderStatusPK pk = jpa.getId();
		this.activityOrCC = pk.getActivityOrCC();
		this.initTime = pk.getInitTime();
		this.partNumber = pk.getPartNumber();
		this.order_nbr = jpa.getOrder_nbr();
		this.execution_completed = jpa.getExecution_completed();
		this.completed_time = jpa.getCompleted_time();
		this.comments = jpa.getComments();
	}

	/**
	 * @return the activityOrCC
	 */
	public String getActivityOrCC() {
		return activityOrCC;
	}

	/**
	 * @param activityOrCC the activityOrCC to set
	 */
	public void setActivityOrCC(String activityOrCC) {
		this.activityOrCC = activityOrCC;
	}

	/**
	 * @return the initTime
	 */
	public String getInitTime() {
		return initTime;
	}

	/**
	 * @param initTime the initTime to set
	 */
	public void setInitTime(String initTime) {
		this.initTime = initTime;
	}

	/**
	 * @return the partNumber
	 */
	public String getPartNumber() {
		return partNumber;
	}

	/**
	 * @param partNumber the partNumber to set
	 */
	public void setPartNumber(String partNumber) {
		this.partNumber = partNumber;
	}

	/**
	 * @return the order_nbr
	 */
	public String getOrder_nbr() {
		return order_nbr;
	}

	/**
	 * @param order_nbr the order_nbr to set
	 */
	public void setOrder_nbr(String order_nbr) {
		this.order_nbr = order_nbr;
	}

	/**
	 * @return the execution_completed
	 */
	public String getExecution_completed() {
		return execution_completed;
	}

	/**
	 * @param execution_completed the execution_completed to set
	 */
	public void setExecution_completed(String execution_completed) {
		this.execution_completed = execution_completed;
	}

	/**
	 * @return the completed_time
	 */
	public String getCompleted_time() {
		return completed_time;
	}

	/**
	 * @param completed_time the completed_time to set
	 */
	public void setCompleted_time(String completed_time) {
		this.completed_time = completed_time;
	}

	/**
	 * @return the comments
	 */
	public String getComments() {
		return comments;
	}

	/**
	 * @param comments the comments to set
	 */
	public void setComments(String comments) {
		this.comments = comments;
	}



}
