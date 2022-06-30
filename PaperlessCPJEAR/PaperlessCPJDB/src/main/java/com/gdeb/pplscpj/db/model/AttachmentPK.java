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

	@Column(name="PROCESS_TYPE")
	private String processType;

	@Column(name="ATTACHMENT_TITLE")
	private String attachmentTitle;

	public AttachmentPK() {
	}
	public String getXrefId() {
		return this.xrefId;
	}
	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}
	public String getProcessType() {
		return this.processType;
	}
	public void setProcessType(String processType) {
		this.processType = processType;
	}
	public String getAttachmentTitle() {
		return this.attachmentTitle;
	}
	public void setAttachmentTitle(String attachmentTitle) {
		this.attachmentTitle = attachmentTitle;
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
			&& this.processType.equals(castOther.processType)
			&& this.attachmentTitle.equals(castOther.attachmentTitle);
	}

	public int hashCode() {
		final int prime = 31;
		int hash = 17;
		hash = hash * prime + this.xrefId.hashCode();
		hash = hash * prime + this.processType.hashCode();
		hash = hash * prime + this.attachmentTitle.hashCode();
		
		return hash;
	}
}