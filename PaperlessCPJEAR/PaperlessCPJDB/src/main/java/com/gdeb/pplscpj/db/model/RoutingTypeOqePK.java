package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the ROUTING_TYPE_OQES database table.
 * 
 */
@Embeddable
public class RoutingTypeOqePK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="PROCESS_TYPE")
	private String processType;

	@Column(name="ROUTING_TYPE")
	private String routingType;

	private String oqe;

	public RoutingTypeOqePK() {
	}
	public String getProcessType() {
		return this.processType;
	}
	public void setProcessType(String processType) {
		this.processType = processType;
	}
	public String getRoutingType() {
		return this.routingType;
	}
	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}
	public String getOqe() {
		return this.oqe;
	}
	public void setOqe(String oqe) {
		this.oqe = oqe;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof RoutingTypeOqePK)) {
			return false;
		}
		RoutingTypeOqePK castOther = (RoutingTypeOqePK)other;
		return 
			this.processType.equals(castOther.processType)
			&& this.routingType.equals(castOther.routingType)
			&& this.oqe.equals(castOther.oqe);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.processType.hashCode();
		hash = hash * prime + this.routingType.hashCode();
		hash = hash * prime + this.oqe.hashCode();
		
		return hash;
	}
}