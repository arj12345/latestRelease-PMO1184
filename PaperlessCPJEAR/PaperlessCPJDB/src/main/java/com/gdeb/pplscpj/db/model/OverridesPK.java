package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the OVERRIDES database table.
 * 
 */
@Embeddable
public class OverridesPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="XREF_ID")
	private String xrefId;

	@Column(name="XREF_SEQ")
	private String xrefSeq;

	@Column(name="ROUTING_TYPE")
	private String routingType;

	@Column(name="PROCESS_TYPE")
	private String processType;

	private String badge;

	public OverridesPK() {
	}
	public String getXrefId() {
		return this.xrefId;
	}
	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}
	public String getXrefSeq() {
		return this.xrefSeq;
	}
	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}
	public String getRoutingType() {
		return this.routingType;
	}
	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}
	public String getProcessType() {
		return this.processType;
	}
	public void setProcessType(String processType) {
		this.processType = processType;
	}
	public String getBadge() {
		return this.badge;
	}
	public void setBadge(String badge) {
		this.badge = badge;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof OverridesPK)) {
			return false;
		}
		OverridesPK castOther = (OverridesPK)other;
		return 
			this.xrefId.equals(castOther.xrefId)
			&& this.xrefSeq.equals(castOther.xrefSeq)
			&& this.routingType.equals(castOther.routingType)
			&& this.processType.equals(castOther.processType)
			&& this.badge.equals(castOther.badge);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.xrefId.hashCode();
		hash = hash * prime + this.xrefSeq.hashCode();
		hash = hash * prime + this.routingType.hashCode();
		hash = hash * prime + this.processType.hashCode();
		hash = hash * prime + this.badge.hashCode();
		
		return hash;
	}
}