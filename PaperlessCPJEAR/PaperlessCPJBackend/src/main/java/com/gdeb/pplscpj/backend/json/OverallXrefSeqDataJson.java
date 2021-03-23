package com.gdeb.pplscpj.backend.json;

import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;

public class OverallXrefSeqDataJson {

	private String xrefId;
	private String xrefSeq;
	private Timestamp createdTime;
	private String currentRouting;
	private String deficiencyCode;
	private String deficiencyDescription;
	private String eventType;
	private String hull;
	private Timestamp issuedTime;
	private String jointNo;
	private String lastModifiedUser;
	private Timestamp modifiedTime;
	private String otherDescription;
	private String processCode;
	private String processDescription;
	private String processType;
	private String status;
	
	public OverallXrefSeqDataJson(OverallXrefSeqData jpa) {
		OverallXrefSeqDataPK id = jpa.getId();
		this.xrefId = id.getXrefId();
		this.xrefSeq = id.getXrefSeq();
		this.createdTime = jpa.getCreatedTime();
		this.currentRouting = jpa.getCurrentRouting();
		this.deficiencyCode = jpa.getDeficiencyCode();
		this.deficiencyDescription = jpa.getDeficiencyDescription();
		this.eventType = jpa.getEventType();
		this.hull = jpa.getHull();
		this.issuedTime = jpa.getIssuedTime();
		this.jointNo = jpa.getJointNo();
		this.lastModifiedUser = jpa.getLastModifiedUser();
		this.modifiedTime = jpa.getModifiedTime();
		this.otherDescription = jpa.getOtherDescription();
		this.processCode = jpa.getProcessCode();
		this.processDescription = jpa.getProcessDescription();
		this.processType = jpa.getProcessType();
		this.status = jpa.getStatus();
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

	public Timestamp getCreatedTime() {
		return createdTime;
	}

	public void setCreatedTime(Timestamp createdTime) {
		this.createdTime = createdTime;
	}

	public String getCurrentRouting() {
		return currentRouting;
	}

	public void setCurrentRouting(String currentRouting) {
		this.currentRouting = currentRouting;
	}

	public String getDeficiencyCode() {
		return deficiencyCode;
	}

	public void setDeficiencyCode(String deficiencyCode) {
		this.deficiencyCode = deficiencyCode;
	}

	public String getDeficiencyDescription() {
		return deficiencyDescription;
	}

	public void setDeficiencyDescription(String deficiencyDescription) {
		this.deficiencyDescription = deficiencyDescription;
	}

	public String getEventType() {
		return eventType;
	}

	public void setEventType(String eventType) {
		this.eventType = eventType;
	}

	public String getHull() {
		return hull;
	}

	public void setHull(String hull) {
		this.hull = hull;
	}

	public Timestamp getIssuedTime() {
		return issuedTime;
	}

	public void setIssuedTime(Timestamp issuedTime) {
		this.issuedTime = issuedTime;
	}

	public String getJointNo() {
		return jointNo;
	}

	public void setJointNo(String jointNo) {
		this.jointNo = jointNo;
	}

	public String getLastModifiedUser() {
		return lastModifiedUser;
	}

	public void setLastModifiedUser(String lastModifiedUser) {
		this.lastModifiedUser = lastModifiedUser;
	}

	public Timestamp getModifiedTime() {
		return modifiedTime;
	}

	public void setModifiedTime(Timestamp modifiedTime) {
		this.modifiedTime = modifiedTime;
	}

	public String getOtherDescription() {
		return otherDescription;
	}

	public void setOtherDescription(String otherDescription) {
		this.otherDescription = otherDescription;
	}

	public String getProcessCode() {
		return processCode;
	}

	public void setProcessCode(String processCode) {
		this.processCode = processCode;
	}

	public String getProcessDescription() {
		return processDescription;
	}

	public void setProcessDescription(String processDescription) {
		this.processDescription = processDescription;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}


}
