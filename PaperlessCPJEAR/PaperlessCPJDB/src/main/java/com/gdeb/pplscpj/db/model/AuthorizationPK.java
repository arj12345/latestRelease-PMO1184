package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the "AUTHORIZATION" database table.
 * 
 */
@Embeddable
public class AuthorizationPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="\"ACTION\"")
	private String action;

	@Column(name="SIGN_TYPE")
	private String signType;

	@Column(name="SIGN_DETAILS")
	private String signDetails;

	@Column(name="PROCESS_TYPE")
	private String processType;

	public AuthorizationPK() {
	}
	public String getAction() {
		return this.action;
	}
	public void setAction(String action) {
		this.action = action;
	}
	public String getSignType() {
		return this.signType;
	}
	public void setSignType(String signType) {
		this.signType = signType;
	}
	public String getSignDetails() {
		return this.signDetails;
	}
	public void setSignDetails(String signDetails) {
		this.signDetails = signDetails;
	}
	public String getProcessType() {
		return this.processType;
	}
	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof AuthorizationPK)) {
			return false;
		}
		AuthorizationPK castOther = (AuthorizationPK)other;
		return 
			this.action.equals(castOther.action)
			&& this.signType.equals(castOther.signType)
			&& this.signDetails.equals(castOther.signDetails)
			&& this.processType.equals(castOther.processType);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.action.hashCode();
		hash = hash * prime + this.signType.hashCode();
		hash = hash * prime + this.signDetails.hashCode();
		hash = hash * prime + this.processType.hashCode();
		
		return hash;
	}
}