package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.sql.Timestamp;


/**
 * The persistent class for the OVERALL_DATA database table.
 * 
 */
@Entity
@Table(name="OVERALL_DATA", schema="PPLSCPJ")
@NamedQuery(name="OverallData.findAll", query="SELECT o FROM OverallData o")
public class OverallData implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	@Column(name="XREF_ID")
	private String xrefId;

	@Column(name="CURRENT_ROUTING")
	private String currentRouting;

	private String hull;

	@Column(name="JOINT_NO")
	private String jointNo;

	@Column(name="MODIFIED_TIME")
	private Timestamp lastModified;

	@Column(name="LAST_MODIFIED_USER")
	private String lastModifiedUser;

	@Column(name="PROCESS_TYPE")
	private String processType;

	private String status;

	@Column(name="CURRENT_XREF_SEQ")
	private String currentXrefSeq;
	
	@Column(name="EDITORIAL_LAST_ROUTING")
	private String editorialLastRouting;

	public OverallData() {
	}

	public String getXrefId() {
		return this.xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}

	public String getCurrentRouting() {
		return this.currentRouting;
	}

	public void setCurrentRouting(String currentRouting) {
		this.currentRouting = currentRouting;
	}

	public String getHull() {
		return this.hull;
	}

	public void setHull(String hull) {
		this.hull = hull;
	}

	public String getJointNo() {
		return this.jointNo;
	}

	public void setJointNo(String jointNo) {
		this.jointNo = jointNo;
	}

	public Timestamp getLastModified() {
		return this.lastModified;
	}

	public void setLastModified(Timestamp lastModified) {
		this.lastModified = lastModified;
	}

	public String getLastModifiedUser() {
		return this.lastModifiedUser;
	}

	public void setLastModifiedUser(String lastModifiedUser) {
		this.lastModifiedUser = lastModifiedUser;
	}

	public String getProcessType() {
		return this.processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getStatus() {
		return this.status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getCurrentXrefSeq() {
		return this.currentXrefSeq;
	}

	public void setCurrentXrefSeq(String currentXrefSeq) {
		this.currentXrefSeq = currentXrefSeq;
	}
	
	public String getEditorialLastRouting() {
		return this.editorialLastRouting;
	}

	public void setEditorialLastRouting(String editorialLastRouting) {
		this.editorialLastRouting = editorialLastRouting;
	}

}