package com.gdeb.pplscpj.backend.json;

public class DeleteOrDeactivateAttachmentRequestJson {

	private String xrefId;
	private long attachmentId;
	private String modifiedBadge;
	private String modifiedComment;
	private String processType;
	
	public DeleteOrDeactivateAttachmentRequestJson(String xrefId, long attachmentId, String modifiedBadge, String modifiedComment, String processType) {
		this.xrefId = xrefId;
		this.attachmentId = attachmentId;
		this.modifiedBadge = modifiedBadge;
		this.modifiedComment = modifiedComment;
		this.processType = processType;
	}

	public String getXrefId() {
		return xrefId;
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

	public String getModifiedBadge() {
		return modifiedBadge;
	}

	public void setModifiedBadge(String modifiedBadge) {
		this.modifiedBadge = modifiedBadge;
	}

	public String getModifiedComment() {
		return modifiedComment;
	}

	public void setModifiedComment(String modifiedComment) {
		this.modifiedComment = modifiedComment;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}


	
}
