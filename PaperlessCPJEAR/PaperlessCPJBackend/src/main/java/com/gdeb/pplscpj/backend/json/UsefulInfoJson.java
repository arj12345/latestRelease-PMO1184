package com.gdeb.pplscpj.backend.json;

import java.util.Date;
import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.UsefulInfo;

public class UsefulInfoJson {
	private String name;
	private String acronym;
	private String details;
	private String additionalInformation;
	private String url;
	private String deactivated;

	private Date timestamp;
	
	/**
	 * @param name
	 * @param acronym
	 * @param details
	 * @param additionalInformation
	 * @param url
	 * @param deactivated
	 * @param timestamp
	 */
	public UsefulInfoJson(UsefulInfo jpa) {
		super();
		this.name = jpa.getName();
		this.acronym = jpa.getAcronym();
		this.details = jpa.getDetails();
		this.additionalInformation = jpa.getAdditionalInformation();
		this.url = jpa.getUrl();
		this.deactivated = jpa.getDeactivated();
		this.timestamp = jpa.getTimestamp();
	}

	/**
	 * @return the name
	 */
	public String getName() {
		return name;
	}

	/**
	 * @param name the name to set
	 */
	public void setName(String name) {
		this.name = name;
	}

	/**
	 * @return the acronym
	 */
	public String getAcronym() {
		return acronym;
	}

	/**
	 * @param acronym the acronym to set
	 */
	public void setAcronym(String acronym) {
		this.acronym = acronym;
	}

	/**
	 * @return the details
	 */
	public String getDetails() {
		return details;
	}

	/**
	 * @param details the details to set
	 */
	public void setDetails(String details) {
		this.details = details;
	}

	/**
	 * @return the additionalInformation
	 */
	public String getAdditionalInformation() {
		return additionalInformation;
	}

	/**
	 * @param additionalInformation the additionalInformation to set
	 */
	public void setAdditionalInformation(String additionalInformation) {
		this.additionalInformation = additionalInformation;
	}

	/**
	 * @return the url
	 */
	public String getUrl() {
		return url;
	}

	/**
	 * @param url the url to set
	 */
	public void setUrl(String url) {
		this.url = url;
	}

	/**
	 * @return the deactivated
	 */
	public String getDeactivated() {
		return deactivated;
	}

	/**
	 * @param deactivated the deactivated to set
	 */
	public void setDeactivated(String deactivated) {
		this.deactivated = deactivated;
	}

	/**
	 * @return the timestamp
	 */
	public Date getTimestamp() {
		return timestamp;
	}

	/**
	 * @param timestamp the timestamp to set
	 */
	public void setTimestamp(Date timestamp) {
		this.timestamp = timestamp;
	}



}
