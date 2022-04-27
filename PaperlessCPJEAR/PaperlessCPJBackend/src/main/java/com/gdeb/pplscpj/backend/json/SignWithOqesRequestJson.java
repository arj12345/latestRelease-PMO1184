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
	private List<SignatureOQESJson> oqeCollections;
	private List<FillerOqeJson> fillerOqeList;
	private List<AdminUpdateRecordJson> adminUpdatePrevsList;
	private String signDetails;
	private String foremanCode;
	private String leadTrade;
	private String workOrder;
	private String deptNumber;
	private String stopLightStatus;
	private boolean correctiveSign;
	private boolean exclusionInspection;
	//Need to pass in lastModified as String instead of Timestamp so that Gson does not handle the conversion
	private String lastModified; 
	
	public SignWithOqesRequestJson(
			RoutingSignatureJson routingSignatureRecord, 
			List<SignatureOqeJson> routingOqeList, 
			List<SignatureOQESJson> oqeCollections, 
			String processType, 
			long originalSignatureId, 
			String condition, 
			String jointNumber, 
			String hull, 
			List<FillerOqeJson> fillerOqeList, 
			List<AdminUpdateRecordJson> adminUpdatePrevsList, 
			String signDetails, 
			String foremanCode, 
			String leadTrade, 
			String workOrder, 
			String deptNumber, 
			String stopLightStatus,
			boolean correctiveSign,
			boolean exclusionInspection,
			String lastModified
			) {

		this.processType = processType;
		this.originalSignatureId = originalSignatureId;
		this.condition = condition;
		this.jointNumber = jointNumber;
		this.hull = hull;
		this.routingSignatureRecord = routingSignatureRecord;
		this.routingOqeList = routingOqeList;
		this.oqeCollections = oqeCollections;
		this.fillerOqeList = fillerOqeList;
		this.adminUpdatePrevsList =adminUpdatePrevsList;
		this.signDetails = signDetails;
		this.foremanCode = foremanCode;
		this.leadTrade = leadTrade;
		this.workOrder = workOrder;
		this.deptNumber = deptNumber;
		this.stopLightStatus = stopLightStatus;
		this.correctiveSign = correctiveSign;
		this.exclusionInspection = exclusionInspection;
		this.lastModified = lastModified;
		
	}

	/**
	 * @return the oqeCollections
	 */
	public List<SignatureOQESJson> getOqeCollections() {
		return oqeCollections;
	}

	/**
	 * @param oqeCollections the oqeCollections to set
	 */
	public void setOqeCollections(List<SignatureOQESJson> oqeCollections) {
		this.oqeCollections = oqeCollections;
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

	public String getStopLightStatus() {
		return stopLightStatus;
	}

	public void setStopLightStatus(String stopLightStatus) {
		this.stopLightStatus = stopLightStatus;
	}

	public boolean isCorrectiveSign() {
		return correctiveSign;
	}

	public void setCorrectiveSign(boolean correctiveSign) {
		this.correctiveSign = correctiveSign;
	}

	public boolean isExclusionInspection() {
		return exclusionInspection;
	}

	public void setExclusionInspection(boolean exclusionInspection) {
		this.exclusionInspection = exclusionInspection;
	}
	
	public String getLastModified() {
		return lastModified;
	}

	public void setLastModified(String lastModified) {
		this.lastModified = lastModified;
	}
	
}
