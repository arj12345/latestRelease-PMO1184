package com.gdeb.pplscpj.backend.json;

public class NextJobDXCJson {
	private String xref;
	private String seq;
	private String cpj_status;
	private String next_job;
	
	public NextJobDXCJson (String xref, String seq, String cpj_status, String next_job) {
		this.xref = xref;
		this.seq = seq;
		this.cpj_status = cpj_status;
		this.next_job = next_job;
	}
	
	public NextJobDXCJson () {
		
	}

	public String getXref() {
		return xref;
	}

	public void setXref(String xref) {
		this.xref = xref;
	}

	public String getSeq() {
		return seq;
	}

	public void setSeq(String seq) {
		this.seq = seq;
	}

	public String getCpj_status() {
		return cpj_status;
	}

	public void setCpj_status(String cpj_status) {
		this.cpj_status = cpj_status;
	}

	public String getNext_job() {
		return next_job;
	}

	public void setNext_job(String next_job) {
		this.next_job = next_job;
	}
	
}
