package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.sql.Timestamp;


/**
 * The persistent class for the ROUTING_SIGNATURES database table.
 * 
 */
@Entity
@Table(name="ROUTINGS_SUMMARY")
@NamedQuery(name="RoutingsSummary.findAll", query="SELECT r FROM RoutingsSummary r")
public class RoutingsSummary implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy=GenerationType.AUTO)
	private long id;
	
	@Column(name="CURRENT_ROUTING")
	private String currentRouting;

	@Column(name="XREF_ID")
	private String xrefID;

	@Column(name="XREF_SEQ")
	private String xrefSequence;
	
	@Column(name="DISPLAY_ORDER")
	private long displayOrder;
	
	@Column(name="ROUTING_TYPE")
	private String routingType;
	
	@Column(name="ROUTING_STATUS")
	private String routingStatus;
	
	@Column(name="CREATION_DATE")
	private Timestamp creationDate;
	
	@Column(name="ADDITIONAL_DETAILS")
	private String additionalDetails;
	
	@Column(name="PROCESS_TYPE")
	private String processType;
	
	public RoutingsSummary() {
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