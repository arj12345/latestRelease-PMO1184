package com.gdeb.pplscpj.backend.json;

public class CriticalDataChangeResponse {

	private String xrefId;
	private String xrefSeq;
	private boolean signaturesExist;
	private String nextJob;
	private String processType;
	
	public CriticalDataChangeResponse() {
		
	}
	
	public CriticalDataChangeResponse(String xrefId, String xrefSeq, boolean signaturesExist, String nextJob, String processType) {
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.signaturesExist = signaturesExist;
		this.nextJob = nextJob;
		this.processType = processType;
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

	public boolean isSignaturesExist() {
		return signaturesExist;
	}

	public void setSignaturesExist(boolean signaturesExist) {
		this.signaturesExist = signaturesExist;
	}

	public String getNextJob() {
		return nextJob;
	}

	public void setNextJob(String nextJob) {
		this.nextJob = nextJob;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}
	
}
