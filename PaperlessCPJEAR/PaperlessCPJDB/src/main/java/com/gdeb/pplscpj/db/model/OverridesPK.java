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

	private long counter;

	@Column(name="XREF_ID")
	private String xrefId;

	@Column(name="XREF_SEQ")
	private String xrefSeq;

	@Column(name="PROCESS_TYPE")
	private String processType;

	@Column(name="ROUTING_TYPE")
	private String routingType;

	@Column(name="VALIDATION_TYPE")
	private String validationType;

	private String badge;

	public OverridesPK() {
	}
	public long getCounter() {
		return this.counter;
	}
	public void setCounter(long counter) {
		this.counter = counter;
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
	public String getValidationType() {
		return this.validationType;
	}
	public void setValidationType(String validationType) {
		this.validationType = validationType;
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
			(this.counter == castOther.counter)
			&& this.xrefId.equals(castOther.xrefId)
			&& this.xrefSeq.equals(castOther.xrefSeq)
			&& this.processType.equals(castOther.processType)
			&& this.routingType.equals(castOther.routingType)
			&& this.validationType.equals(castOther.validationType)
			&& this.badge.equals(castOther.badge);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + ((int) (this.counter ^ (this.counter >>> 32)));
		hash = hash * prime + this.xrefId.hashCode();
		hash = hash * prime + this.xrefSeq.hashCode();
		hash = hash * prime + this.processType.hashCode();
		hash = hash * prime + this.routingType.hashCode();
		hash = hash * prime + this.validationType.hashCode();
		hash = hash * prime + this.badge.hashCode();
		
		return hash;
	}
}