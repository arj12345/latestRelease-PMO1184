package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.ErrorCodes;

import javax.persistence.Column;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import java.sql.Timestamp;
import java.util.Date;

public class ErrorCodesJson {
	private long errorId;
	private String code;
	private String type;
	private String category;
	private String description;
	private String processType;
	private String priority;
	private String status;
	private Timestamp createdDate;
	private String notes;

	public ErrorCodesJson(ErrorCodes jpa) {
		this.errorId = jpa.getErrorId();
		this.code = jpa.getCode();
		this.type = jpa.getType();
		this.category = jpa.getCategory();
		this.description = jpa.getDescription();
		this.processType = jpa.getProcessType();
		this.priority = jpa.getPriority();
		this.status = jpa.getStatus();
		this.createdDate = jpa.getCreatedDate();
		this.notes = jpa.getNotes();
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