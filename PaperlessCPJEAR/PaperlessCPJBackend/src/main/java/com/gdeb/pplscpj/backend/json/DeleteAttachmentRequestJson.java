package com.gdeb.pplscpj.backend.json;

public class DeleteAttachmentRequestJson {

	private String xrefId;
	private String processType;
	private String attachmentTitle;
	
	public DeleteAttachmentRequestJson(String xrefId, String processType, String attachmentTitle) {
		this.xrefId = xrefId;
		this.processType = processType;
		this.attachmentTitle = attachmentTitle;
	}

	public String getXrefId() {
		return xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}


	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getAttachmentTitle() {
		return attachmentTitle;
	}

	public void setAttachmentTitle(String attachmentTitle) {
		this.attachmentTitle = attachmentTitle;
	}
	
}
