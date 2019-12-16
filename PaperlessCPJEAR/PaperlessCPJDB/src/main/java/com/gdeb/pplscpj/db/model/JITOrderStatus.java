package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the JIT_ORDER_STATUS database table.
 * 
 */
@Entity
@Table(name="JIT_ORDER_STATUS", schema="MMP")
@NamedQuery(name="JITOrderStatus.findAll", query="SELECT m FROM JITOrderStatus m")
public class JITOrderStatus implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private JITOrderStatusPK id;

	private String order_nbr;

	private String execution_completed;
	
	private String completed_time;
	
	private String comments;

	public JITOrderStatus() {
	}

	public JITOrderStatusPK getId() {
		return this.id;
	}

	public void setId(JITOrderStatusPK id) {
		this.id = id;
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