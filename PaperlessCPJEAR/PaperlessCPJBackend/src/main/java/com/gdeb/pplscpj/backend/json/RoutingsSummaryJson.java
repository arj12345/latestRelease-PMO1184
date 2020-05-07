package com.gdeb.pplscpj.backend.json;

import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingsSummary;

public class RoutingsSummaryJson {

	private long id;
	private String xrefID;
	private String xrefSequence;
	private long displayOrder;
	private String routingType;
	private String routingStatus;
	private Timestamp creationDate;
	private String additionalDetails;
	private String processType;
	private String currentRouting;
	
	
	public RoutingsSummaryJson(RoutingsSummary jpa) {
		this.id = jpa.getId();
		this.xrefID = jpa.getXrefID();
		this.xrefSequence = jpa.getXrefSequence();
		this.displayOrder = jpa.getDisplayOrder();
		this.routingType = jpa.getRoutingType();
		this.routingStatus = jpa.getRoutingStatus();
		this.creationDate = jpa.getCreationDate();
		this.additionalDetails = jpa.getAdditionalDetails();
		this.processType = jpa.getProcessType();
		this.currentRouting = jpa.getCurrentRouting();
	}


	/**
	 * @return the id
	 */
	public long getId() {
		return id;
	}


	/**
	 * @param id the id to set
	 */
	public void setId(long id) {
		this.id = id;
	}


	/**
	 * @return the xrefID
	 */
	public String getXrefID() {
		return xrefID;
	}


	/**
	 * @param xrefID the xrefID to set
	 */
	public void setXrefID(String xrefID) {
		this.xrefID = xrefID;
	}


	/**
	 * @return the xrefSequence
	 */
	public String getXrefSequence() {
		return xrefSequence;
	}


	/**
	 * @param xrefSequence the xrefSequence to set
	 */
	public void setXrefSequence(String xrefSequence) {
		this.xrefSequence = xrefSequence;
	}


	/**
	 * @return the displayOrder
	 */
	public long getDisplayOrder() {
		return displayOrder;
	}


	/**
	 * @param displayOrder the displayOrder to set
	 */
	public void setDisplayOrder(long displayOrder) {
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
