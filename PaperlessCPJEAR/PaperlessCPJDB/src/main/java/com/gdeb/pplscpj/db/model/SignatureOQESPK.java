package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the SIGNATURE_OQES database table.
 * 
 */
@Embeddable
public class SignatureOQESPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="SIGNATURE_ID")
	private long signatureId;

	private long counter1;

	private long counter2;

	@Column(name="XREF_SEQ")
	private String xrefSeq;

	@Column(name="XREF_ID")
	private String xrefId;
	
	@Column(name="ATTACHMENT_ID")
	private long attachmentId;

	public SignatureOQESPK() {
	}
	public long getSignatureId() {
		return this.signatureId;
	}
	public void setSignatureId(long signatureId) {
		this.signatureId = signatureId;
	}
	public long getCounter1() {
		return this.counter1;
	}
	public void setCounter1(long counter1) {
		this.counter1 = counter1;
	}
	public long getCounter2() {
		return this.counter2;
	}
	public void setCounter2(long counter2) {
		this.counter2 = counter2;
	}
	public String getXrefSeq() {
		return this.xrefSeq;
	}
	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}
	public String getXrefId() {
		return this.xrefId;
	}
	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}
	
	public long getAttachmentId() {
		return attachmentId;
	}

	public void setAttachmentId(long attachmentId) {
		this.attachmentId = attachmentId;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof SignatureOQESPK)) {
			return false;
		}
		SignatureOQESPK castOther = (SignatureOQESPK)other;
		return 
			(this.signatureId == castOther.signatureId)
			&& (this.attachmentId == castOther.attachmentId)
			&& (this.counter1 == castOther.counter1)
			&& (this.counter2 == castOther.counter2)
			&& this.xrefSeq.equals(castOther.xrefSeq)
			&& this.xrefId.equals(castOther.xrefId);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + ((int) (this.signatureId ^ (this.signatureId >>> 32)));
		hash = hash * prime + ((int) (this.attachmentId ^ (this.attachmentId >>> 32)));
		hash = hash * prime + ((int) (this.counter1 ^ (this.counter1 >>> 32)));
		hash = hash * prime + ((int) (this.counter2 ^ (this.counter2 >>> 32)));
		hash = hash * prime + this.xrefSeq.hashCode();
		hash = hash * prime + this.xrefId.hashCode();
		
		return hash;
	}
}