package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;


/**
 * The persistent class for the ROUTING_TYPE_OQES database table.
 * 
 */
@Entity
@Table(name="ROUTING_TYPE_OQES")
@NamedQuery(name="RoutingTypeOqe.findAll", query="SELECT r FROM RoutingTypeOqe r")
public class RoutingTypeOqe implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private RoutingTypeOqePK id;

	@Column(name="ADDITIONAL_REQUIREMENTS")
	private String additionalRequirements;

	@Column(name="OQE_DETAILS")
	private String oqeDetails;

	@Column(name="OQE_DISPLAYNAME")
	private String oqeDisplayname;

	@Column(name="OQE_ORDER")
	private BigDecimal oqeOrder;

	@Column(name="OQE_REQUIRED")
	private String oqeRequired;

	@Column(name="OQE_VALIDATION_REQUIRED")
	private String oqeValidationRequired;

	public RoutingTypeOqe() {
	}

	public RoutingTypeOqePK getId() {
		return this.id;
	}

	public void setId(RoutingTypeOqePK id) {
		this.id = id;
	}

	public String getAdditionalRequirements() {
		return this.additionalRequirements;
	}

	public void setAdditionalRequirements(String additionalRequirements) {
		this.additionalRequirements = additionalRequirements;
	}

	public String getOqeDetails() {
		return this.oqeDetails;
	}

	public void setOqeDetails(String oqeDetails) {
		this.oqeDetails = oqeDetails;
	}

	public String getOqeDisplayname() {
		return this.oqeDisplayname;
	}

	public void setOqeDisplayname(String oqeDisplayname) {
		this.oqeDisplayname = oqeDisplayname;
	}

	public BigDecimal getOqeOrder() {
		return this.oqeOrder;
	}

	public void setOqeOrder(BigDecimal oqeOrder) {
		this.oqeOrder = oqeOrder;
	}

	public String getOqeRequired() {
		return this.oqeRequired;
	}

	public void setOqeRequired(String oqeRequired) {
		this.oqeRequired = oqeRequired;
	}

	public String getOqeValidationRequired() {
		return this.oqeValidationRequired;
	}

	public void setOqeValidationRequired(String oqeValidationRequired) {
		this.oqeValidationRequired = oqeValidationRequired;
	}

}