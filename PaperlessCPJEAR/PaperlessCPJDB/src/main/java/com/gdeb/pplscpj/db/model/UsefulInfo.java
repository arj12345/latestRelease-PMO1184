package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.util.Date;


/**
 * The persistent class for the USEFUL_INFO database table.
 * 
 */
@Entity
@Table(name="USEFUL_INFO", schema="PPLSCPJ")
@NamedQuery(name="UsefulInfo.findAll", query="SELECT u FROM UsefulInfo u")
public class UsefulInfo implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	private String name;

	private String acronym;

	@Column(name="ADDITIONAL_INFORMATION")
	private String additionalInformation;

	private String deactivated;

	private String details;

	@Temporal(TemporalType.DATE)
	@Column(name="\"CREATED_TIME\"")
	private Date timestamp;

	private String url;

	public UsefulInfo() {
	}

	public String getName() {
		return this.name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getAcronym() {
		return this.acronym;
	}

	public void setAcronym(String acronym) {
		this.acronym = acronym;
	}

	public String getAdditionalInformation() {
		return this.additionalInformation;
	}

	public void setAdditionalInformation(String additionalInformation) {
		this.additionalInformation = additionalInformation;
	}

	public String getDeactivated() {
		return this.deactivated;
	}

	public void setDeactivated(String deactivated) {
		this.deactivated = deactivated;
	}

	public String getDetails() {
		return this.details;
	}

	public void setDetails(String details) {
		this.details = details;
	}

	public Date getTimestamp() {
		return this.timestamp;
	}

	public void setTimestamp(Date timestamp) {
		this.timestamp = timestamp;
	}

	public String getUrl() {
		return this.url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

}