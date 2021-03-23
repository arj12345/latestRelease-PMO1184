package com.gdeb.pplscpj.backend.json;

public class GetKafkaCodeForEventRequestJson {

	private String action;
	private String signType;
	private String signDetails;
	private String processType;
	
	public GetKafkaCodeForEventRequestJson(String action, String signType, String signDetails, String processType) {
		this.action = action;
		this.signType = signType;
		this.signDetails = signDetails;
		this.processType = processType;
	}

	public String getAction() {
		return action;
	}

	public void setAction(String action) {
		this.action = action;
	}

	public String getSignType() {
		return signType;
	}

	public void setSignType(String signType) {
		this.signType = signType;
	}

	public String getSignDetails() {
		return signDetails;
	}

	public void setSignDetails(String signDetails) {
		this.signDetails = signDetails;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}
	
}
