package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import java.sql.Timestamp;

import javax.persistence.*;

/**
 * The primary key class for the COMMENTS database table.
 * 
 */
@Embeddable
public class CommentPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="XREF_ID")
	private String xrefId;

	@Column(name="XREF_SEQ")
	private String xrefSeq;

	private String badge;

	//@Temporal(TemporalType.TIMESTAMP)
	@Column(name="CREATED_TIME")
	private Timestamp dateTime;

	public CommentPK() {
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
	public String getBadge() {
		return this.badge;
	}
	public void setBadge(String badge) {
		this.badge = badge;
	}
	public Timestamp getDateTime() {
		return this.dateTime;
	}
	public void setDateTime(Timestamp dateTime) {
		this.dateTime = dateTime;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof CommentPK)) {
			return false;
		}
		CommentPK castOther = (CommentPK)other;
		return 
			this.xrefId.equals(castOther.xrefId)
			&& this.xrefSeq.equals(castOther.xrefSeq)
			&& this.badge.equals(castOther.badge)
			&& this.dateTime.equals(castOther.dateTime);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.xrefId.hashCode();
		hash = hash * prime + this.xrefSeq.hashCode();
		hash = hash * prime + this.badge.hashCode();
		hash = hash * prime + this.dateTime.hashCode();
		
		return hash;
	}
	
	@Override
	public String toString() {
		return "CommentPK [xrefId=" + xrefId + ", xrefSeq=" + xrefSeq + ", badge=" + badge + ", dateTime=" + dateTime
				+ "]";
	}
}