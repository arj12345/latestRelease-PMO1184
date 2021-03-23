package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.sql.Timestamp;


/**
 * The persistent class for the OVERALL_XREF_SEQ_DATA database table.
 * 
 */
@Entity
@Table(name="OVERALL_XREF_SEQ_DATA", schema="PPLSCPJ")
@NamedQuery(name="OverallXrefSeqData.findAll", query="SELECT o FROM OverallXrefSeqData o")
public class OverallXrefSeqData implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private OverallXrefSeqDataPK id;

	@Column(name="CREATED_TIME")
	private Timestamp createdTime;

	@Column(name="CURRENT_ROUTING")
	private String currentRouting;

	@Column(name="DEFICIENCY_CODE")
	private String deficiencyCode;

	@Column(name="DEFICIENCY_DESCRIPTION")
	private String deficiencyDescription;

	@Column(name="EVENT_TYPE")
	private String eventType;

	private String hull;

	@Column(name="ISSUED_TIME")
	private Timestamp issuedTime;

	@Column(name="JOINT_NO")
	private String jointNo;

	@Column(name="LAST_MODIFIED_USER")
	private String lastModifiedUser;

	@Column(name="MODIFIED_TIME")
	private Timestamp modifiedTime;

	@Column(name="OTHER_DESCRIPTION")
	private String otherDescription;

	@Column(name="PROCESS_CODE")
	private String processCode;

	@Column(name="PROCESS_DESCRIPTION")
	private String processDescription;

	@Column(name="PROCESS_TYPE")
	private String processType;

	private String status;

	public OverallXrefSeqData() {
	}

	public OverallXrefSeqDataPK getId() {
		return this.id;
	}

	public void setId(OverallXrefSeqDataPK id) {
		this.id = id;
	}

	public Timestamp getCreatedTime() {
		return this.createdTime;
	}

	public void setCreatedTime(Timestamp createdTime) {
		this.createdTime = createdTime;
	}

	public String getCurrentRouting() {
		return this.currentRouting;
	}

	public void setCurrentRouting(String currentRouting) {
		this.currentRouting = currentRouting;
	}

	public String getDeficiencyCode() {
		return this.deficiencyCode;
	}

	public void setDeficiencyCode(String deficiencyCode) {
		this.deficiencyCode = deficiencyCode;
	}

	public String getDeficiencyDescription() {
		return this.deficiencyDescription;
	}

	public void setDeficiencyDescription(String deficiencyDescription) {
		this.deficiencyDescription = deficiencyDescription;
	}

	public String getEventType() {
		return this.eventType;
	}

	public void setEventType(String eventType) {
		this.eventType = eventType;
	}

	public String getHull() {
		return this.hull;
	}

	public void setHull(String hull) {
		this.hull = hull;
	}

	public Timestamp getIssuedTime() {
		return this.issuedTime;
	}

	public void setIssuedTime(Timestamp issuedTime) {
		this.issuedTime = issuedTime;
	}

	public String getJointNo() {
		return this.jointNo;
	}

	public void setJointNo(String jointNo) {
		this.jointNo = jointNo;
	}

	public String getLastModifiedUser() {
		return this.lastModifiedUser;
	}

	public void setLastModifiedUser(String lastModifiedUser) {
		this.lastModifiedUser = lastModifiedUser;
	}

	public Timestamp getModifiedTime() {
		return this.modifiedTime;
	}

	public void setModifiedTime(Timestamp modifiedTime) {
		this.modifiedTime = modifiedTime;
	}

	public String getOtherDescription() {
		return this.otherDescription;
	}

	public void setOtherDescription(String otherDescription) {
		this.otherDescription = otherDescription;
	}

	public String getProcessCode() {
		return this.processCode;
	}

	public void setProcessCode(String processCode) {
		this.processCode = processCode;
	}

	public String getProcessDescription() {
		return this.processDescription;
	}

	public void setProcessDescription(String processDescription) {
		this.processDescription = processDescription;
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

}