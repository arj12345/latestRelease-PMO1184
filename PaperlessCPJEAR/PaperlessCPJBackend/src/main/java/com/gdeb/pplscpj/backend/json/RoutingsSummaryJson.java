package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;
import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.RoutingsSummaryPK;

public class RoutingsSummaryJson {

	private String xrefId;
	private String xrefSeq;
	private String processType;
	private String routingType;
	private String status;
	private String currentRouting;
	private BigDecimal displayOrder;
	private String details;
	private Timestamp creationDate;
	private BigDecimal hullNumber;
	private String activated;
	
	
	public RoutingsSummaryJson(RoutingsSummary jpa) {
		RoutingsSummaryPK pk = jpa.getId();
		this.xrefId = pk.getXrefId();
		this.xrefSeq = pk.getXrefSeq();
		this.routingType = pk.getRoutingType();
		this.processType = pk.getProcessType();
		this.status = jpa.getStatus();
		this.currentRouting = jpa.getCurrentRouting();
		this.displayOrder = jpa.getDisplayOrder();
		this.details = jpa.getDetails();
		this.creationDate = jpa.getCreationDate();
		this.hullNumber = jpa.getHullNumber();
		this.activated = jpa.getActivated();
	}


	/**
	 * @return the xrefId
	 */
	public String getXrefId() {
		return xrefId;
	}


	/**
	 * @param xrefId the xrefId to set
	 */
	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}


	/**
	 * @return the xrefSeq
	 */
	public String getXrefSeq() {
		return xrefSeq;
	}


	/**
	 * @param xrefSeq the xrefSeq to set
	 */
	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}


	/**
	 * @return the processType
	 */
	public String getProcessType() {
		return processType;
	}


	/**
	 * @param processType the processType to set
	 */
	public void setProcessType(String processType) {
		this.processType = processType;
	}


	/**
	 * @return the routingType
	 */
	public String getRoutingType() {
		return routingType;
	}


	/**
	 * @param routingType the routingType to set
	 */
	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}


	/**
	 * @return the status
	 */
	public String getStatus() {
		return status;
	}


	/**
	 * @param status the status to set
	 */
	public void setStatus(String status) {
		this.status = status;
	}


	/**
	 * @return the currentRouting
	 */
	public String getCurrentRouting() {
		return currentRouting;
	}


	/**
	 * @param currentRouting the currentRouting to set
	 */
	public void setCurrentRouting(String currentRouting) {
		this.currentRouting = currentRouting;
	}


	/**
	 * @return the displayOrder
	 */
	public BigDecimal getDisplayOrder() {
		return displayOrder;
	}


	/**
	 * @param displayOrder the displayOrder to set
	 */
	public void setDisplayOrder(BigDecimal displayOrder) {
		this.displayOrder = displayOrder;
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
	 * @return the creationDate
	 */
	public Timestamp getCreationDate() {
		return creationDate;
	}


	/**
	 * @param creationDate the creationDate to set
	 */
	public void setCreationDate(Timestamp creationDate) {
		this.creationDate = creationDate;
	}


	/**
	 * @return the hullNumber
	 */
	public BigDecimal getHullNumber() {
		return hullNumber;
	}


	/**
	 * @param hullNumber the hullNumber to set
	 */
	public void setHullNumber(BigDecimal hullNumber) {
		this.hullNumber = hullNumber;
	}


	/**
	 * @return the activated
	 */
	public String getActivated() {
		return activated;
	}


	/**
	 * @param hide the hide to set
	 */
	public void setActivated(String activated) {
		this.activated = activated;
	}



}
