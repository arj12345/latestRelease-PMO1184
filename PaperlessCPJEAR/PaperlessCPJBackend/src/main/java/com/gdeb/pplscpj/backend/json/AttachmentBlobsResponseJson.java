package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class AttachmentBlobsResponseJson {

	private String xrefId;
	private List<BlobSeqAndIdJson> blobAndInfoList;
	
	public AttachmentBlobsResponseJson () {
		
	}

	public String getXrefId() {
		return xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}

	public List<BlobSeqAndIdJson> getBlobAndInfoList() {
		return blobAndInfoList;
	}

	public void setBlobAndInfoList(List<BlobSeqAndIdJson> blobAndInfoList) {
		this.blobAndInfoList = blobAndInfoList;
	}



}
