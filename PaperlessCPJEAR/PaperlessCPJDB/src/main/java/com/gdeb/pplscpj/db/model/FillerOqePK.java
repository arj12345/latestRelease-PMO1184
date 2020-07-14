package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the FILLER_OQE database table.
 * 
 */
@Embeddable
public class FillerOqePK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="SIGNATURE_ID")
	private long signatureId;

	private long counter;

	public FillerOqePK() {
	}
	public long getSignatureId() {
		return this.signatureId;
	}
	public void setSignatureId(long signatureId) {
		this.signatureId = signatureId;
	}
	public long getCounter() {
		return this.counter;
	}
	public void setCounter(long counter) {
		this.counter = counter;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof FillerOqePK)) {
			return false;
		}
		FillerOqePK castOther = (FillerOqePK)other;
		return 
			(this.signatureId == castOther.signatureId)
			&& (this.counter == castOther.counter);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + ((int) (this.signatureId ^ (this.signatureId >>> 32)));
		hash = hash * prime + ((int) (this.counter ^ (this.counter >>> 32)));
		
		return hash;
	}
	
	@Override
	public String toString() {
		return "FillerOqePK [signatureId=" + signatureId + ", counter=" + counter + "]";
	}
}