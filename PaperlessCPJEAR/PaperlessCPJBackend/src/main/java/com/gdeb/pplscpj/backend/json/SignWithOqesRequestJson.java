package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class SignWithOqesRequestJson {

	private String routingType;
	private String processType;
	private RoutingSignatureJson routingSignatureRecord;
	private List<SignatureOqeJson> routingOqeList;
	
	public SignWithOqesRequestJson(RoutingSignatureJson routingSignatureRecord, List<SignatureOqeJson> routingOqeList, String routingType, String processType) {
		this.routingType = routingType;
		this.processType = processType;
		this.setRoutingSignatureRecord(routingSignatureRecord);
		this.setRoutingOqeList(routingOqeList);
	}

	public RoutingSignatureJson getRoutingSignatureRecord() {
		return routingSignatureRecord;
	}

	public void setRoutingSignatureRecord(RoutingSignatureJson routingSignatureRecord) {
		this.routingSignatureRecord = routingSignatureRecord;
	}

	public List<SignatureOqeJson> getRoutingOqeList() {
		return routingOqeList;
	}

	public void setRoutingOqeList(List<SignatureOqeJson> routingOqeList) {
		this.routingOqeList = routingOqeList;
	}

	public String getRoutingType() {
		return routingType;
	}

	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}
	
}
