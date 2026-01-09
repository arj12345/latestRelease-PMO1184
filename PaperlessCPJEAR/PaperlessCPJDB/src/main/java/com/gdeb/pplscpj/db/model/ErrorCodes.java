package com.gdeb.pplscpj.db.model;

import javax.persistence.*;
import java.io.Serializable;
import java.util.Date;


/**
 * The persistent class for the USEFUL_INFO database table.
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
	private String description;
	private String status;



	@Temporal(TemporalType.DATE)
	@Column(name="\"CREATED_DATE\"")
	private Date createdDate;


	public ErrorCodes() {
	}

	public static long getSerialVersionUID() {
		return serialVersionUID;
	}

	public long getError_id() {
		return errorId;
	}

	public void setError_id(long errorId) {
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