package com.gdeb.pplscpj.backend.json;

public class CriticalDataChangeResponse {

	private String xrefId;
	private boolean signaturesExist;
	private String nextJob;
	
	public CriticalDataChangeResponse() {
		
	}
	
	public CriticalDataChangeResponse(String xrefId, boolean signaturesExist, String nextJob) {
		this.xrefId = xrefId;
		this.signaturesExist = signaturesExist;
		this.nextJob = nextJob;
	}

	public String getXrefId() {
		return xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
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
	
}
