package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;
import java.sql.Timestamp;


/**
 * The persistent class for the ROUTINGS_SUMMARY database table.
 * 
 */
@Entity
@Table(name="ROUTINGS_SUMMARY")
@NamedQuery(name="RoutingsSummary.findAll", query="SELECT r FROM RoutingsSummary r")
public class RoutingsSummary implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private RoutingsSummaryPK id;

	@Column(name="ADDITIONAL_DETAILS")
	private String additionalDetails;

	@Column(name="CREATION_DATE")
	private Timestamp creationDate;

	@Column(name="CURRENT_ROUTING")
	private String currentRouting;

	@Column(name="DISPLAY_ORDER")
	private BigDecimal displayOrder;

	@Column(name="HULL_NUMBER")
	private BigDecimal hullNumber;

	@Column(name="ROUTING_STATUS")
	private String routingStatus;

	public RoutingsSummary() {
	}

	public RoutingsSummaryPK getId() {
		return this.id;
	}

	public void setId(RoutingsSummaryPK id) {
		this.id = id;
	}

	public String getAdditionalDetails() {
		return this.additionalDetails;
	}

	public void setAdditionalDetails(String additionalDetails) {
		this.additionalDetails = additionalDetails;
	}

	public Timestamp getCreationDate() {
		return this.creationDate;
	}

	public void setCreationDate(Timestamp creationDate) {
		this.creationDate = creationDate;
	}

	public String getCurrentRouting() {
		return this.currentRouting;
	}

	public void setCurrentRouting(String currentRouting) {
		this.currentRouting = currentRouting;
	}

	public BigDecimal getDisplayOrder() {
		return this.displayOrder;
	}

	public void setDisplayOrder(BigDecimal displayOrder) {
		this.displayOrder = displayOrder;
	}

	public BigDecimal getHullNumber() {
		return this.hullNumber;
	}

	public void setHullNumber(BigDecimal hullNumber) {
		this.hullNumber = hullNumber;
	}

	public String getRoutingStatus() {
		return this.routingStatus;
	}

	public void setRoutingStatus(String routingStatus) {
		this.routingStatus = routingStatus;
	}

}