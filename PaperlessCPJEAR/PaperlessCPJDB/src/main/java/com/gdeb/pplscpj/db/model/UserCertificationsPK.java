package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the STATE_TRANSITION database table.
 * 
 */
@Embeddable
public class UserCertificationsPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	private String badge;

	@Column(name="COURSE_CODE")
	private String courseCode;

	@Column(name="CERTIFICATION_ID")
	private String certificationId;

	public UserCertificationsPK() {
	}
	
	public String getBadge() {
		return badge;
	}


	public void setBadge(String badge) {
		this.badge = badge;
	}


	public String getCourseCode() {
		return courseCode;
	}


	public void setCourseCode(String courseCode) {
		this.courseCode = courseCode;
	}


	public String getCertificationId() {
		return certificationId;
	}


	public void setCertificationId(String certificationId) {
		this.certificationId = certificationId;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof UserCertificationsPK)) {
			return false;
		}
		UserCertificationsPK castOther = (UserCertificationsPK)other;
		return 
			this.badge.equals(castOther.badge)
			&& this.courseCode.equals(castOther.courseCode)
			&& this.certificationId.equals(castOther.certificationId);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.badge.hashCode();
		hash = hash * prime + this.courseCode.hashCode();
		hash = hash * prime + this.certificationId.hashCode();
		
		return hash;
	}
	@Override
	public String toString() {
		return "StateTransitionPK [badge=" + badge + ", courseCode=" + courseCode
				+ ", certificationId=" + certificationId + "]";
	}
}