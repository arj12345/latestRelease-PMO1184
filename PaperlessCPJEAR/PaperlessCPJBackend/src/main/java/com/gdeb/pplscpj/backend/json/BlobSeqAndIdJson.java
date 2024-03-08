package com.gdeb.pplscpj.backend.json;

public class BlobSeqAndIdJson {

	private String xrefSeq;
	private Integer attachmentId;
	private byte[] attachment;
	
	public BlobSeqAndIdJson (String xrefSeq, Integer attachmentId, byte[] attachment) {
		this.xrefSeq = xrefSeq;
		this.attachmentId = attachmentId;
		this.attachment = attachment;
	}
	
	public BlobSeqAndIdJson () {
		
	}

	public String getXrefSeq() {
		return xrefSeq;
	}

	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}

	public Integer getAttachmentId() {
		return attachmentId;
	}

	public void setAttachmentId(Integer attachmentId) {
		this.attachmentId = attachmentId;
	}

	public byte[] getAttachment() {
		return attachment;
	}

	public void setAttachment(byte[] attachment) {
		this.attachment = attachment;
	}
	
}
