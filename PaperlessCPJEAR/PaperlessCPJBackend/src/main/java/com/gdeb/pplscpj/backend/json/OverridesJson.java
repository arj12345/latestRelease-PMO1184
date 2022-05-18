package com.gdeb.pplscpj.backend.json;

import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.Overrides;
import com.gdeb.pplscpj.db.model.OverridesPK;

public class OverridesJson {

//	private String xrefId;
//	private String xrefSeq;
//	private String routingType;
//	private String processType;
//	private String badge;
	private OverridesPK id;
	
	private String active;
	private String disabledUsername;
	private String disabledBadge;
	private Timestamp disabledTime;
	private String enabledBadge;
	private Timestamp enabledTime;
	private String enabledUsername;
	private String overrideComment;
	private String username;
	private String validationType;
	
	
	public OverridesJson(Overrides jpa) {
		this.id = jpa.getId();
//		this.xrefId = pk.getXrefId();
//		this.xrefSeq = pk.getXrefSeq();
//		this.routingType = pk.getRoutingType();
//		this.processType = pk.getProcessType();
//		this.badge = pk.getBadge();
		this.active = jpa.getActive();
		this.disabledUsername = jpa.getDisabledUsername();
		this.disabledBadge = jpa.getDisabledBadge();
		this.disabledTime = jpa.getDisabledTime();
		this.enabledBadge = jpa.getEnabledBadge();
		this.enabledTime = jpa.getEnabledTime();
		this.enabledUsername = jpa.getEnabledUsername();
		this.overrideComment = jpa.getOverrideComment();
		this.username = jpa.getUsername();
		this.validationType = jpa .getValidationType();
	}


//	public String getXrefId() {
//		return xrefId;
//	}
//
//
//	public void setXrefId(String xrefId) {
//		this.xrefId = xrefId;
//	}
//
//
//	public String getXrefSeq() {
//		return xrefSeq;
//	}
//
//
//	public void setXrefSeq(String xrefSeq) {
//		this.xrefSeq = xrefSeq;
//	}
//
//
//	public String getRoutingType() {
//		return routingType;
//	}
//
//
//	public void setRoutingType(String routingType) {
//		this.routingType = routingType;
//	}
//
//
//	public String getProcessType() {
//		return processType;
//	}
//
//
//	public void setProcessType(String processType) {
//		this.processType = processType;
//	}
//
//
//	public String getBadge() {
//		return badge;
//	}
//
//
//	public void setBadge(String badge) {
//		this.badge = badge;
//	}


	public String getActive() {
		return active;
	}


	public void setActive(String active) {
		this.active = active;
	}


	public String getDisabledUsername() {
		return disabledUsername;
	}


	public void setDisabledUsername(String disabledUsername) {
		this.disabledUsername = disabledUsername;
	}


	public String getDisabledBadge() {
		return disabledBadge;
	}


	public void setDisabledBadge(String disabledBadge) {
		this.disabledBadge = disabledBadge;
	}


	public Timestamp getDisabledTime() {
		return disabledTime;
	}


	public void setDisabledTime(Timestamp disabledTime) {
		this.disabledTime = disabledTime;
	}


	public String getEnabledBadge() {
		return enabledBadge;
	}


	public void setEnabledBadge(String enabledBadge) {
		this.enabledBadge = enabledBadge;
	}


	public Timestamp getEnabledTime() {
		return enabledTime;
	}


	public void setEnabledTime(Timestamp enabledTime) {
		this.enabledTime = enabledTime;
	}


	public String getEnabledUsername() {
		return enabledUsername;
	}


	public void setEnabledUsername(String enabledUsername) {
		this.enabledUsername = enabledUsername;
	}


	public String getOverrideComment() {
		return overrideComment;
	}


	public void setOverrideComment(String overrideComment) {
		this.overrideComment = overrideComment;
	}


	public String getUsername() {
		return username;
	}


	public void setUsername(String username) {
		this.username = username;
	}


	public String getValidationType() {
		return validationType;
	}


	public void setValidationType(String validationType) {
		this.validationType = validationType;
	}


	public OverridesPK getId() {
		return id;
	}


	public void setId(OverridesPK id) {
		this.id = id;
	}
}
