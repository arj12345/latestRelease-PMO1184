package com.gdeb.pplscpj.backend.json;

public class DeleteAttachmentRequestJson {

	private String xrefId;
	private String xrefSeq;
	private String processType;
	//private String routingType;
	private String attachmentName;
	
	public DeleteAttachmentRequestJson(String xrefId, String xrefSeq, String processType, String attachmentName) {
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
		//this.routingType = routingType;
		this.attachmentName = attachmentName;
	}

	public String getXrefId() {
		return xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}

	public String getXrefSeq() {
		return xrefSeq;
	}

	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

//	public String getRoutingType() {
//		return routingType;
//	}
//
//	public void setRoutingType(String routingType) {
//		this.routingType = routingType;
//	}

	public String getAttachmentName() {
		return attachmentName;
	}

	public void setAttachmentName(String attachmentName) {
		this.attachmentName = attachmentName;
	}
	
}
