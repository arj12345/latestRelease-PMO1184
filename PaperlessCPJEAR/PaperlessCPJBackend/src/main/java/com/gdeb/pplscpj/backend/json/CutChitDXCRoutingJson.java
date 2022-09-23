package com.gdeb.pplscpj.backend.json;

public class CutChitDXCRoutingJson {
	private String operation;
	private String status;
	
	public CutChitDXCRoutingJson (String operation, String status) {
		this.operation = operation;
		this.status = status;
	}
	
	public CutChitDXCRoutingJson () {
		
	}

	public String getOperation() {
		return operation;
	}

	public void setOperation(String operation) {
		this.operation = operation;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}
}
