package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;


/**
 * The persistent class for the Routings table.
 * 
 */
@Entity
@Table(name="ROUTINGS", schema="PPLSCPJ")
@NamedQuery(name="RoutingsDB.findAll", query="SELECT m FROM RoutingsDB m")
public class RoutingsDB implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	private String routing_type;

	@Column(name="PROCESS_TYPE")
	private String process_type;

	@Column(name="ROUTING_ORDER")
	private BigDecimal sequence;
	
	@Column(name="DISPLAY_NAME")
	private String display_name;

	public RoutingsDB() {
	}

	/**
	 * @return the process_type
	 */
	public String getProcess_type() {
		return process_type;
	}

	/**
	 * @param process_type the process_type to set
	 */
	public void setProcess_type(String process_type) {
		this.process_type = process_type;
	}

	/**
	 * @return the sequence
	 */
	public BigDecimal getSequence() {
		return sequence;
	}

	/**
	 * @param sequence the sequence to set
	 */
	public void setSequence(BigDecimal sequence) {
		this.sequence = sequence;
	}

	/**
	 * @return the routing_type
	 */
	public String getRouting_type() {
		return routing_type;
	}

	/**
	 * @param routing_type the routing_type to set
	 */
	public void setRouting_type(String routing_type) {
		this.routing_type = routing_type;
	}

	/**
	 * @return the display_name
	 */
	public String getDisplay_name() {
		return display_name;
	}

	/**
	 * @param display_name the display_name to set
	 */
	public void setDisplay_name(String display_name) {
		this.display_name = display_name;
	}



}