package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class GetAttachmentBlobsRequestJson {

	private String xrefId;
	private List<Integer> attachmentIds;
	
	public GetAttachmentBlobsRequestJson () {
		
	}

	public String getXrefId() {
		return xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}

	public List<Integer> getAttachmentIds() {
		return attachmentIds;
	}

	public void setAttachmentIds(List<Integer> attachmentIds) {
		this.attachmentIds = attachmentIds;
	}
	
	
}
