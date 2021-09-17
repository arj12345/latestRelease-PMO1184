package com.gdeb.pplscpj.util;

import java.math.BigDecimal;
import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.RoutingSignature;

public class RoutingSignatureWithRoutingNumber {
	
	private long id;
	private String badge;
	private String comments;
	private Timestamp dateTime;
	private String routingType;
	private String xrefSeq;
	private String signType;
	private String username;
	private String xrefId;
	private BigDecimal changeNumber;
	private Timestamp modifiedTime;
	private String adminSignType;
	private String pending;
	private String correctiveSignerId;
	private String correctiveSignerBadge;
	private String kicked;
	private BigDecimal subRoute;
	
	private BigDecimal routingNumber; // Needed to compare routing signatures with RoutingSignatureComparator
	private BigDecimal secondaryRoutingNumber;
	
	public RoutingSignatureWithRoutingNumber(RoutingSignature jpa, BigDecimal routingNumber, BigDecimal secondaryRoutingNumber) {
		this.id = jpa.getId();
		this.badge = jpa.getBadge();
		this.comments = jpa.getComments();
		this.dateTime = jpa.getDateTime();
		this.routingType = jpa.getRoutingType();
		this.xrefSeq = jpa.getXrefSeq();
		this.signType = jpa.getSignType();
		this.username = jpa.getUsername();
		this.xrefId = jpa.getXrefId();
		this.changeNumber = jpa.getChangeNumber();
		this.modifiedTime = jpa.getModifiedTime();
		this.adminSignType = jpa.getAdminSignType();
		this.pending = jpa.getPending();
		this.correctiveSignerId = jpa.getCorrectiveSignerId();
		this.correctiveSignerBadge = jpa.getCorrectiveSignerBadge();
		this.kicked = jpa.getKicked();
		this.subRoute = jpa.getSubRoute();
		this.routingNumber = routingNumber;
		this.secondaryRoutingNumber = secondaryRoutingNumber;
	}


	public long getId() {
		return id;
	}


	public void setId(long id) {
		this.id = id;
	}


	public String getBadge() {
		return badge;
	}


	public void setBadge(String badge) {
		this.badge = badge;
	}


	public String getComments() {
		return comments;
	}


	public void setComments(String comments) {
		this.comments = comments;
	}


	public Timestamp getDateTime() {
		return dateTime;
	}


	public void setDateTime(Timestamp dateTime) {
		this.dateTime = dateTime;
	}


	public String getRoutingType() {
		return routingType;
	}


	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}


	public String getXrefSeq() {
		return xrefSeq;
	}


	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}


	public String getSignType() {
		return signType;
	}


	public void setSignType(String signType) {
		this.signType = signType;
	}


	public String getUsername() {
		return username;
	}


	public void setUsername(String username) {
		this.username = username;
	}


	public String getXrefId() {
		return xrefId;
	}


	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}


	public BigDecimal getChangeNumber() {
		return changeNumber;
	}


	public void setChangeNumber(BigDecimal changeNumber) {
		this.changeNumber = changeNumber;
	}


	/**
	 * @return the modifiedTime
	 */
	public Timestamp getModifiedTime() {
		return modifiedTime;
	}


	/**
	 * @param modifiedTime the modifiedTime to set
	 */
	public void setModifiedTime(Timestamp modifiedTime) {
		this.modifiedTime = modifiedTime;
	}


	/**
	 * @return the adminSignType
	 */
	public String getAdminSignType() {
		return adminSignType;
	}


	/**
	 * @param adminSignType the adminSignType to set
	 */
	public void setAdminSignType(String adminSignType) {
		this.adminSignType = adminSignType;
	}


	/**
	 * @return the pending
	 */
	public String getPending() {
		return pending;
	}


	/**
	 * @param pending the pending to set
	 */
	public void setPending(String pending) {
		this.pending = pending;
	}


	/**
	 * @return the correctiveSignerId
	 */
	public String getCorrectiveSignerId() {
		return correctiveSignerId;
	}


	/**
	 * @param correctiveSignerId the correctiveSignerId to set
	 */
	public void setCorrectiveSignerId(String correctiveSignerId) {
		this.correctiveSignerId = correctiveSignerId;
	}


	/**
	 * @return the correctiveSignerBadge
	 */
	public String getCorrectiveSignerBadge() {
		return correctiveSignerBadge;
	}


	/**
	 * @param correctiveSignerBadge the correctiveSignerBadge to set
	 */
	public void setCorrectiveSignerBadge(String correctiveSignerBadge) {
		this.correctiveSignerBadge = correctiveSignerBadge;
	}


	/**
	 * @return the kicked
	 */
	public String getKicked() {
		return kicked;
	}


	/**
	 * @param kicked the kicked to set
	 */
	public void setKicked(String kicked) {
		this.kicked = kicked;
	}
	
	public BigDecimal getSubRoute() {
		return subRoute;
	}


	public void setSubRoute(BigDecimal subRoute) {
		this.subRoute = subRoute;
	}


	public BigDecimal getRoutingNumber() {
		return routingNumber;
	}


	public void setRoutingNumber(BigDecimal routingNumber) {
		this.routingNumber = routingNumber;
	}


	public BigDecimal getSecondaryRoutingNumber() {
		return secondaryRoutingNumber;
	}


	public void setSecondaryRoutingNumber(BigDecimal secondaryRoutingNumber) {
		this.secondaryRoutingNumber = secondaryRoutingNumber;
	}
}
