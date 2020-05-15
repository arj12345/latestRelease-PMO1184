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
	
}
