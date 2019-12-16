package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the JIT_ORDER_STATUS database table.
 * 
 */
@Embeddable
public class JITOrderStatusPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="ACTIVITY_OR_CC")
	private String activityOrCC;

	@Column(name="INITIATED_TIME")
	private String initTime;
	
	@Column(name="PART_NUMBER")
	private String partNumber;

	public JITOrderStatusPK() {
	}
	
	public String getActivityOrCC() {
		return this.activityOrCC;
	}
	public void setActivityOrCC(String activityOrCC) {
		this.activityOrCC = activityOrCC;
	}
	
	public String getInitTime() {
		return this.initTime;
	}
	public void setInitTime(String initTime) {
		this.initTime = initTime;
	}
	
	public String getPartNumber() {
		return this.partNumber;
	}
	public void setPartNumber(String partNumber) {
		this.partNumber = partNumber;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof JITOrderStatusPK)) {
			return false;
		}
		JITOrderStatusPK castOther = (JITOrderStatusPK)other;
		return 
			this.activityOrCC.equals(castOther.activityOrCC)
			&& this.initTime.equals(castOther.initTime)
			&& this.partNumber.equals(castOther.partNumber);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.activityOrCC.hashCode();
		hash = hash * prime + this.initTime.hashCode();
		hash = hash * prime + this.partNumber.hashCode();
		
		return hash;
	}
}