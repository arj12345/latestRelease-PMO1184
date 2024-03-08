package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class SignWithOqesRequestJson {

	@Override
	public String toString() {
		return "SignWithOqesRequestJson [processType=" + processType + ", originalSignatureId=" + originalSignatureId
				+ ", condition=" + condition + ", jointNumber=" + jointNumber + ", hull=" + hull
				+ ", routingSignatureRecord=" + routingSignatureRecord + ", oqeCollections=" + oqeCollections
				+ ", attachmentOQEs=" + attachmentOQEs + ", adminUpdatePrevsList=" + adminUpdatePrevsList
				+ ", signDetails=" + signDetails + ", foremanCode=" + foremanCode + ", leadTrade=" + leadTrade
				+ ", workOrder=" + workOrder + ", deptNumber=" + deptNumber + ", stopLightStatus=" + stopLightStatus
				+ ", correctiveSign=" + correctiveSign + ", exclusionInspection=" + exclusionInspection
				+ ", lastModified=" + lastModified + "]";
	}
	
	private String processType;
	private long originalSignatureId; //for admin update scenarios
	private String condition;
	private String jointNumber;
	private String hull;
	private RoutingSignatureJson routingSignatureRecord;
	private List<SignatureOQESJson> oqeCollections;
	private List<AttachmentJson> attachmentOQEs;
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
			List<SignatureOQESJson> oqeCollections, 
			List<AttachmentJson> attachmentOQEs,
			String processType, 
			long originalSignatureId, 
			String condition, 
			String jointNumber, 
			String hull, 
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
		this.oqeCollections = oqeCollections;
		this.attachmentOQEs = attachmentOQEs;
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
	 * @return the attachmentOQEs
	 */
	public List<AttachmentJson> getAttachmentOQEs() {
		return attachmentOQEs;
	}

	/**
	 * @param attachmentOQEs the attachmentOQEs to set
	 */
	public void setAttachmentOQEs(List<AttachmentJson> attachmentOQEs) {
		this.attachmentOQEs = attachmentOQEs;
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
