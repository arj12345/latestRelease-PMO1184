package com.gdeb.pplscpj.db.model;

import javax.persistence.*;
import java.io.Serializable;
import java.sql.Timestamp;
import java.util.Date;

/**
 * The persistent class for the ERROR_CODES database table.
 *
 */
@Entity
@Table(name="ERROR_CODES", schema="PPLSCPJ")
@NamedQuery(name="ErrorCodes.findAll", query="SELECT u FROM ErrorCodes u")
public class ErrorCodes implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	@Column(name="ERROR_ID")
	private long errorId;
	private String code;
	private String type;
	private String category;
	private String description;
	@Column(name="PROCESS_TYPE")
	private String processType;
	private String priority;
	private String status;
	@Column(name="CREATED_DATE")
	private Timestamp createdDate;
	private String notes;

	public ErrorCodes() {
	}

	public static long getSerialVersionUID() {
		return serialVersionUID;
	}

	public long getErrorId() {
		return errorId;
	}

	public void setErrorId(long errorId) {
		this.errorId = errorId;
	}

	public String getCode() {
		return code;
	}

	public void setCode(String code) {
		this.code = code;
	}

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getPriority() {
		return priority;
	}

	public void setPriority(String priority) {
		this.priority = priority;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public Timestamp getCreatedDate() {
		return createdDate;
	}

	public void setCreatedDate(Timestamp createdDate) {
		this.createdDate = createdDate;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}
}