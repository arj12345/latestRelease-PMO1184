package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.ErrorCodes;

import java.util.Date;

public class ErrorCodesJson {
	private long errorId;
	private String code;
	private String type;
	private String description;
	private String status;
	private Date createdDate;


	public ErrorCodesJson(ErrorCodes jpa) {
		super();
		this.errorId = jpa.getError_id();
		this.code = jpa.getCode();
		this.type = jpa.getType();
		this.description = jpa.getDescription();
		this.status = jpa.getStatus();
		this.createdDate = jpa.getCreatedDate();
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

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public Date getCreatedDate() {
		return createdDate;
	}

	public void setCreatedDate(Date createdDate) {
		this.createdDate = createdDate;
	}
}
