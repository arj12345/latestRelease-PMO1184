package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;
import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.RoutingsSummaryPK;

public class RoutingsSummaryJson {

	private String xrefId;
	private String xrefSeq;
	private BigDecimal displayOrder;
	private String routingType;
	private String routingStatus;
	private Timestamp creationDate;
	private String additionalDetails;
	private String processType;
	private String currentRouting;
	
	
	public RoutingsSummaryJson(RoutingsSummary jpa) {
		RoutingsSummaryPK pk = jpa.getId();
		this.xrefId = pk.getXrefId();
		this.xrefSeq = pk.getXrefSeq();
		this.routingType = pk.getRoutingType();
		this.processType = pk.getProcessType();
		
		this.creationDate = jpa.getCreationDate();
		this.displayOrder = jpa.getDisplayOrder();
		this.routingStatus = jpa.getRoutingStatus();
		this.additionalDetails = jpa.getAdditionalDetails();
		this.currentRouting = jpa.getCurrentRouting();
	}


	/**
	 * @return the xrefID
	 */
	public String getXrefID() {
		return xrefId;
	}


	/**
	 * @param xrefID the xrefID to set
	 */
	public void setXrefID(String xrefId) {
		this.xrefId = xrefId;
	}


	/**
	 * @return the xrefSequence
	 */
	public String getXrefSequence() {
		return xrefSeq;
	}


	/**
	 * @param xrefSequence the xrefSequence to set
	 */
	public void setXrefSequence(String xrefSeq) {
		this.xrefSeq = xrefSeq;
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
	 * @return the routingStatus
	 */
	public String getRoutingStatus() {
		return routingStatus;
	}


	/**
	 * @param routingStatus the routingStatus to set
	 */
	public void setRoutingStatus(String routingStatus) {
		this.routingStatus = routingStatus;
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
	 * @return the additionalDetails
	 */
	public String getAdditionalDetails() {
		return additionalDetails;
	}


	/**
	 * @param additionalDetails the additionalDetails to set
	 */
	public void setAdditionalDetails(String additionalDetails) {
		this.additionalDetails = additionalDetails;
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


}
