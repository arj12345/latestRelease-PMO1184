package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class SignWithOqesRequestJson {

	private String processType;
	private String action;
	private String condition;
	private String jointNumber;
	private String hull;
	private RoutingSignatureJson routingSignatureRecord;
	private List<SignatureOqeJson> routingOqeList;
	private List<FillerOqeJson> fillerOqeList;
	
	public SignWithOqesRequestJson(RoutingSignatureJson routingSignatureRecord, List<SignatureOqeJson> routingOqeList, String processType, String action, String condition, String jointNumber, String hull, List<FillerOqeJson> fillerOqeList) {

		this.processType = processType;
		this.action = action;
		this.condition = condition;
		this.jointNumber = jointNumber;
		this.hull = hull;
		this.setRoutingSignatureRecord(routingSignatureRecord);
		this.setRoutingOqeList(routingOqeList);
		this.setFillerOqeList(fillerOqeList);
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

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getAction() {
		return action;
	}

	public void setAction(String action) {
		this.action = action;
	}

	public String getCondition() {
		return condition;
	}

	public void setCondition(String condition) {
		this.condition = condition;
	}

	public String getJointNumber() {
		return jointNumber;
	}

	public void setJointNumber(String jointNumber) {
		this.jointNumber = jointNumber;
	}

	public String getHull() {
		return hull;
	}

	public void setHull(String hull) {
		this.hull = hull;
	}

	public List<FillerOqeJson> getFillerOqeList() {
		return fillerOqeList;
	}

	public void setFillerOqeList(List<FillerOqeJson> fillerOqeList) {
		this.fillerOqeList = fillerOqeList;
	}
	
}
