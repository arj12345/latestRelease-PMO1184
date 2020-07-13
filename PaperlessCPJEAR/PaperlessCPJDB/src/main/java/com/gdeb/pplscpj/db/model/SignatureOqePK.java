package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the SIGNATURE_OQE database table.
 * 
 */
@Embeddable
public class SignatureOqePK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	private String name;

	@Column(name="SIGNATURE_ID")
	private long signatureId;

	public SignatureOqePK() {
	}
	public String getName() {
		return this.name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public long getSignatureId() {
		return this.signatureId;
	}
	public void setSignatureId(long signatureId) {
		this.signatureId = signatureId;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof SignatureOqePK)) {
			return false;
		}
		SignatureOqePK castOther = (SignatureOqePK)other;
		return 
			this.name.equals(castOther.name)
			&& (this.signatureId == castOther.signatureId);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.name.hashCode();
		hash = hash * prime + ((int) (this.signatureId ^ (this.signatureId >>> 32)));
		
		return hash;
	}
	@Override
	public String toString() {
		return "SignatureOqePK [name=" + name + ", signatureId=" + signatureId + "]";
	}
}