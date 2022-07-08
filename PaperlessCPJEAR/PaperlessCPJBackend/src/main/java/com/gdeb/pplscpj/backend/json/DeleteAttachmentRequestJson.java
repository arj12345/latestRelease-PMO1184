package com.gdeb.pplscpj.backend.json;

public class DeleteAttachmentRequestJson {

	private String xrefId;
	private long attachmentId;
	
	public DeleteAttachmentRequestJson(String xrefId, long attachmentId) {
		this.xrefId = xrefId;
		this.attachmentId = attachmentId;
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


	
}
