package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.Routings;
import com.gdeb.pplscpj.db.model.StateTransition;
import com.gdeb.pplscpj.db.model.StateTransitionPK;

public class RoutingsJson {
	
	private String process_type;
	private String sequence;
	private String routing_type;
	private String display_name;
	
	public RoutingsJson(Routings jpa) {
		this.process_type = jpa.getProcess_type();
		this.sequence = jpa.getSequence();
		this.routing_type = jpa.getRouting_type();
		this.display_name = jpa.getDisplay_name();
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
	public String getSequence() {
		return sequence;
	}

	/**
	 * @param sequence the sequence to set
	 */
	public void setSequence(String sequence) {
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
