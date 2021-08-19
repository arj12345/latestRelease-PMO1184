package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class SignWithOqesRequestJson {

	private String processType;
	private long originalSignatureId; //for admin update scenarios
	private String condition;
	private String jointNumber;
	private String hull;
	private RoutingSignatureJson routingSignatureRecord;
	private List<SignatureOqeJson> routingOqeList;
	private List<FillerOqeJson> fillerOqeList;
	private List<AdminUpdateRecordJson> adminUpdatePrevsList;
	private String signDetails;
	private String foremanCode;
	private String leadTrade;
	private String workOrder;
	private String deptNumber;
	
	public SignWithOqesRequestJson(RoutingSignatureJson routingSignatureRecord, List<SignatureOqeJson> routingOqeList, String processType, long originalSignatureId, String condition, String jointNumber, String hull, List<FillerOqeJson> fillerOqeList, List<AdminUpdateRecordJson> adminUpdatePrevsList, String signDetails, String foremanCode, String leadTrade, String workOrder, String deptNumber) {

		this.processType = processType;
		this.originalSignatureId = originalSignatureId;
		this.condition = condition;
		this.jointNumber = jointNumber;
		this.hull = hull;
		this.setRoutingSignatureRecord(routingSignatureRecord);
		this.setRoutingOqeList(routingOqeList);
		this.setFillerOqeList(fillerOqeList);
		this.setAdminUpdatePrevsList(adminUpdatePrevsList);
		this.signDetails = signDetails;
		this.foremanCode = foremanCode;
		this.leadTrade = leadTrade;
		this.workOrder = workOrder;
		this.deptNumber = deptNumber;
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

	public long getOriginalSignatureId() {
		return originalSignatureId;
	}

	public void setOriginalSignatureId(long originalSignatureId) {
		this.originalSignatureId = originalSignatureId;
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

	public List<AdminUpdateRecordJson> getAdminUpdatePrevsList() {
		return adminUpdatePrevsList;
	}

	public void setAdminUpdatePrevsList(List<AdminUpdateRecordJson> adminUpdatePrevsList) {
		this.adminUpdatePrevsList = adminUpdatePrevsList;
	}

	public String getSignDetails() {
		return signDetails;
	}

	public void setSignDetails(String signDetails) {
		this.signDetails = signDetails;
	}

	public String getForemanCode() {
		return foremanCode;
	}

	public void setForemanCode(String foremanCode) {
		this.foremanCode = foremanCode;
	}

	public String getLeadTrade() {
		return leadTrade;
	}

	public void setLeadTrade(String leadTrade) {
		this.leadTrade = leadTrade;
	}

	public String getWorkOrder() {
		return workOrder;
	}

	public void setWorkOrder(String workOrder) {
		this.workOrder = workOrder;
	}

	public String getDeptNumber() {
		return deptNumber;
	}

	public void setDeptNumber(String deptNumber) {
		this.deptNumber = deptNumber;
	}
	
}
