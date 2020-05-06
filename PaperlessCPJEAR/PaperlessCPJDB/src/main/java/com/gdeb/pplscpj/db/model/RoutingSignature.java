package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.sql.Timestamp;


/**
 * The persistent class for the ROUTING_SIGNATURES database table.
 * 
 */
@Entity
@Table(name="ROUTING_SIGNATURES")
@NamedQuery(name="RoutingSignature.findAll", query="SELECT r FROM RoutingSignature r")
public class RoutingSignature implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	private long id;

	private String badge;

	private String comments;

	@Column(name="DATE_TIME")
	private Timestamp dateTime;

	@Column(name="ROUTING_TYPE")
	private String routingType;

	@Column(name="SIGN_TYPE")
	private String signType;

	private String username;

	@Column(name="XREF_ID")
	private String xrefId;

	@Column(name="XREF_SEQ")
	private String xrefSeq;

	public RoutingSignature() {
	}

	public long getId() {
		return this.id;
	}

	public void setId(long id) {
		this.id = id;
	}

	public String getBadge() {
		return this.badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public String getComments() {
		return this.comments;
	}

	public void setComments(String comments) {
		this.comments = comments;
	}

	public Timestamp getDateTime() {
		return this.dateTime;
	}

	public void setDateTime(Timestamp dateTime) {
		this.dateTime = dateTime;
	}

	public String getRoutingType() {
		return this.routingType;
	}

	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}

	public String getSignType() {
		return this.signType;
	}

	public void setSignType(String signType) {
		this.signType = signType;
	}

	public String getUsername() {
		return this.username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getXrefId() {
		return this.xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}

	public String getXrefSeq() {
		return this.xrefSeq;
	}

	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}

}