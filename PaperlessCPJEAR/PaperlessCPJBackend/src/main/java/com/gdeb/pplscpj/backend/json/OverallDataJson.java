package com.gdeb.pplscpj.backend.json;

import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Id;

import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.RoutingSignature;

public class OverallDataJson {

	
	private String xrefId;
	private String currentRouting;
	private String hull;
	private String jointNo;
	private Timestamp lastModified;
	private String lastModifiedUser;
	private String processType;
	private String status;
	private String currentXrefSeq;
	
	
	public OverallDataJson(OverallData jpa) {
		this.xrefId = jpa.getXrefId();
		this.currentRouting = jpa.getCurrentRouting();
		this.hull = jpa.getHull();
		this.jointNo = jpa.getJointNo();
		this.lastModified = jpa.getLastModified();
		this.lastModifiedUser = jpa.getLastModifiedUser();
		this.processType = jpa.getProcessType();
		this.status = jpa.getStatus();
		this.currentXrefSeq = jpa.getCurrentXrefSeq();
	}


	public String getXrefId() {
		return xrefId;
	}


	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}


	public String getCurrentRouting() {
		return currentRouting;
	}


	public void setCurrentRouting(String currentRouting) {
		this.currentRouting = currentRouting;
	}


	public String getHull() {
		return hull;
	}


	public void setHull(String hull) {
		this.hull = hull;
	}


	public String getJointNo() {
		return jointNo;
	}


	public void setJointNo(String jointNo) {
		this.jointNo = jointNo;
	}


	public Timestamp getLastModified() {
		return lastModified;
	}


	public void setLastModified(Timestamp lastModified) {
		this.lastModified = lastModified;
	}


	public String getLastModifiedUser() {
		return lastModifiedUser;
	}


	public void setLastModifiedUser(String lastModifiedUser) {
		this.lastModifiedUser = lastModifiedUser;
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


	public String getCurrentXrefSeq() {
		return currentXrefSeq;
	}


	public void setCurrentXrefSeq(String currentXrefSeq) {
		this.currentXrefSeq = currentXrefSeq;
	}


}
