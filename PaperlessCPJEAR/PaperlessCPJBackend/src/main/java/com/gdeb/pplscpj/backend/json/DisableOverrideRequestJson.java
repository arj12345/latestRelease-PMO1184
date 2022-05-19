package com.gdeb.pplscpj.backend.json;

public class DisableOverrideRequestJson {

	private String xrefId;
	private String xrefSeq;
	private String badge;
	private String processType;
	private String routingType;
	private String validationType;
	private String disabledBadge;
	private String disabledUsername;
	
	public DisableOverrideRequestJson(String xrefId, String xrefSeq, String badge, String processType, String routingType, String validationType, String disabledBadge, String disabledUsername) {
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.badge = badge;
		this.processType = processType;
		this.routingType = routingType;
		this.validationType = validationType;
		this.disabledBadge = disabledBadge;
		this.disabledUsername = disabledUsername;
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

	public String getBadge() {
		return badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getRoutingType() {
		return routingType;
	}

	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}

	public String getValidationType() {
		return validationType;
	}

	public void setValidationType(String validationType) {
		this.validationType = validationType;
	}

	public String getDisabledBadge() {
		return disabledBadge;
	}

	public void setDisabledBadge(String disabledBadge) {
		this.disabledBadge = disabledBadge;
	}

	public String getDisabledUsername() {
		return disabledUsername;
	}

	public void setDisabledUsername(String disabledUsername) {
		this.disabledUsername = disabledUsername;
	}
	
}
