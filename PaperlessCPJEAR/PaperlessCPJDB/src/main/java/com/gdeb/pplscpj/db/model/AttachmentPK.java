package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;

/**
 * The primary key class for the ATTACHMENTS database table.
 * 
 */
@Embeddable
public class AttachmentPK implements Serializable {
	//default serial version id, required for serializable classes.
	private static final long serialVersionUID = 1L;

	@Column(name="XREF_ID")
	private String xrefId;

	@Column(name="ATTACHMENT_ID")
	private long attachmentId;

	public AttachmentPK() {
	}
	public String getXrefId() {
		return this.xrefId;
	}
	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}
	public long getAttachmentId() {
		return this.attachmentId;
	}
	public void setAttachmentId(long attachmentId) {
		this.attachmentId = attachmentId;
	}

	public boolean equals(Object other) {
		if (this == other) {
			return true;
		}
		if (!(other instanceof AttachmentPK)) {
			return false;
		}
		AttachmentPK castOther = (AttachmentPK)other;
		return 
			this.xrefId.equals(castOther.xrefId)
			&& (this.attachmentId == castOther.attachmentId);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.xrefId.hashCode();
		hash = hash * prime + ((int) (this.attachmentId ^ (this.attachmentId >>> 32)));
		
		return hash;
	}
}