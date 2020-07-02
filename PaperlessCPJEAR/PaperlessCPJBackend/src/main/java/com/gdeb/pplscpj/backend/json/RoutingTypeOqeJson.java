package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;

import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.RoutingTypeOqePK;

public class RoutingTypeOqeJson {

	private String processType;
	private String routingType;
	private String oqe;
	
	private String additionalRequirements;
	private String oqeDetails;
	private String oqeDisplayname;
	private BigDecimal oqeOrder;
	private String oqeRequired;
	private String oqeValidationRequired;
	
	private String displayType;
	private String displayType2;
	private String dropdownList;
	private String condition;
	private BigDecimal maxLength;
	
	public RoutingTypeOqeJson(RoutingTypeOqe jpa) {
		RoutingTypeOqePK pk = jpa.getId();
		this.processType = pk.getProcessType();
		this.routingType = pk.getRoutingType();
		this.oqe = pk.getOqe();
		this.additionalRequirements = jpa.getAdditionalRequirements();
		this.oqeDetails = jpa.getOqeDetails();
		this.oqeDisplayname = jpa.getOqeDisplayname();
		this.oqeOrder = jpa.getOqeOrder();
		this.oqeRequired = jpa.getOqeRequired();
		this.oqeValidationRequired = jpa.getOqeValidationRequired();
		this.displayType = jpa.getDisplayType();
		this.displayType2 = jpa.getDisplayType2();
		this.dropdownList = jpa.getDropdownList();
		this.condition = jpa.getCondition();
		this.maxLength = jpa.getMaxLength();
	}

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getRoutingType() {
		return routingType;
	}

	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}

	public String getOqe() {
		return oqe;
	}

	public void setOqe(String oqe) {
		this.oqe = oqe;
	}

	public String getAdditionalRequirements() {
		return additionalRequirements;
	}

	public void setAdditionalRequirements(String additionalRequirements) {
		this.additionalRequirements = additionalRequirements;
	}

	public String getOqeDetails() {
		return oqeDetails;
	}

	public void setOqeDetails(String oqeDetails) {
		this.oqeDetails = oqeDetails;
	}

	public String getOqeDisplayname() {
		return oqeDisplayname;
	}

	public void setOqeDisplayname(String oqeDisplayname) {
		this.oqeDisplayname = oqeDisplayname;
	}

	public BigDecimal getOqeOrder() {
		return oqeOrder;
	}

	public void setOqeOrder(BigDecimal oqeOrder) {
		this.oqeOrder = oqeOrder;
	}

	public String getOqeRequired() {
		return oqeRequired;
	}

	public void setOqeRequired(String oqeRequired) {
		this.oqeRequired = oqeRequired;
	}

	public String getOqeValidationRequired() {
		return oqeValidationRequired;
	}

	public void setOqeValidationRequired(String oqeValidationRequired) {
		this.oqeValidationRequired = oqeValidationRequired;
	}

	/**
	 * @return the displayType
	 */
	public String getDisplayType() {
		return displayType;
	}

	/**
	 * @param displayType the displayType to set
	 */
	public void setDisplayType(String displayType) {
		this.displayType = displayType;
	}

	/**
	 * @return the displayType2
	 */
	public String getDisplayType2() {
		return displayType2;
	}

	/**
	 * @param displayType2 the displayType2 to set
	 */
	public void setDisplayType2(String displayType2) {
		this.displayType2 = displayType2;
	}

	/**
	 * @return the dropdownList
	 */
	public String getDropdownList() {
		return dropdownList;
	}

	/**
	 * @param dropdownList the dropdownList to set
	 */
	public void setDropdownList(String dropdownList) {
		this.dropdownList = dropdownList;
	}

	/**
	 * @return the condition
	 */
	public String getCondition() {
		return condition;
	}

	/**
	 * @param condition the condition to set
	 */
	public void setCondition(String condition) {
		this.condition = condition;
	}

	/**
	 * @return the maxLength
	 */
	public BigDecimal getMaxLength() {
		return maxLength;
	}

	/**
	 * @param maxLength the maxLength to set
	 */
	public void setMaxLength(BigDecimal maxLength) {
		this.maxLength = maxLength;
	}
	
}
