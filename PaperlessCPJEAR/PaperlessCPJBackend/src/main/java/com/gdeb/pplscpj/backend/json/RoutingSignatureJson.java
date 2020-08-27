package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;
import java.sql.Timestamp;

import com.gdeb.pplscpj.db.model.RoutingSignature;

public class RoutingSignatureJson {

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
	
	
	public RoutingSignatureJson(RoutingSignature jpa) {
		this.id = jpa.getId();
		this.badge = jpa.getBadge();
		this.comments = jpa.getComments();
		this.dateTime = jpa.getDateTime();
		this.routingType = jpa.getRoutingType();
		this.xrefSeq = jpa.getXrefSeq();
		this.signType = jpa.getSignType();
		this.username = jpa.getUsername();
		this.xrefId = jpa.getXrefId();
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
}
