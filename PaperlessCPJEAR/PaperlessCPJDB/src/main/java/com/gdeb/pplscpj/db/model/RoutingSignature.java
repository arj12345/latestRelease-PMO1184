package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.Query;
import com.gdeb.pplscpj.db.model.SignatureOQES;;

/**
 * The persistent class for the ROUTING_SIGNATURES database table.
 * 
 */
@Entity
@Table(name="ROUTING_SIGNATURES", schema="PPLSCPJ")
@NamedQuery(name="RoutingSignature.findAll", query="SELECT r FROM RoutingSignature r")
public class RoutingSignature implements Serializable {
	@Override
	public String toString() {
		return "RoutingSignature [id=" + id + ", adminSignType=" + adminSignType + ", badge=" + badge
				+ ", changeNumber=" + changeNumber + ", comments=" + comments + ", correctiveSignerBadge="
				+ correctiveSignerBadge + ", correctiveSignerId=" + correctiveSignerId + ", dateTime=" + dateTime
				+ ", kicked=" + kicked + ", modifiedTime=" + modifiedTime + ", pending=" + pending + ", routingType="
				+ routingType + ", signType=" + signType + ", username=" + username + ", xrefId=" + xrefId
				+ ", xrefSeq=" + xrefSeq + ", subRoute=" + subRoute + "]";
	}

	private static final long serialVersionUID = 1L;

	@Id
	private long id;

	@Column(name="ADMIN_SIGN_TYPE")
	private String adminSignType;

	private String badge;

	@Column(name="CHANGE_NUMBER")
	private BigDecimal changeNumber;

	private String comments;

	@Column(name="CORRECTIVE_SIGNER_BADGE")
	private String correctiveSignerBadge;

	@Column(name="CORRECTIVE_SIGNER_ID")
	private String correctiveSignerId;

	@Column(name="CREATED_TIME")
	private Timestamp dateTime;

	private String kicked;

	@Column(name="MODIFIED_TIME")
	private Timestamp modifiedTime;

	private String pending;

	@Column(name="ROUTING_TYPE")
	private String routingType;

	@Column(name="SIGN_TYPE")
	private String signType;

	private String username;

	@Column(name="XREF_ID")
	private String xrefId;

	@Column(name="XREF_SEQ")
	private String xrefSeq;
	
	@Column(name="SUBROUTE")
	private BigDecimal subRoute;

	public RoutingSignature() {
	}

	public long getId() {
		return this.id;
	}

	public void setId(long id) {
		this.id = id;
	}

	public String getAdminSignType() {
		return this.adminSignType;
	}

	public void setAdminSignType(String adminSignType) {
		this.adminSignType = adminSignType;
	}

	public String getBadge() {
		return this.badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public BigDecimal getChangeNumber() {
		return this.changeNumber;
	}

	public void setChangeNumber(BigDecimal changeNumber) {
		this.changeNumber = changeNumber;
	}

	public String getComments() {
		return this.comments;
	}

	public void setComments(String comments) {
		this.comments = comments;
	}

	public String getCorrectiveSignerBadge() {
		return this.correctiveSignerBadge;
	}

	public void setCorrectiveSignerBadge(String correctiveSignerBadge) {
		this.correctiveSignerBadge = correctiveSignerBadge;
	}

	public String getCorrectiveSignerId() {
		return this.correctiveSignerId;
	}

	public void setCorrectiveSignerId(String correctiveSignerId) {
		this.correctiveSignerId = correctiveSignerId;
	}

	public Timestamp getDateTime() {
		return this.dateTime;
	}

	public void setDateTime(Timestamp dateTime) {
		this.dateTime = dateTime;
	}

	public String getKicked() {
		return this.kicked;
	}

	public void setKicked(String kicked) {
		this.kicked = kicked;
	}

	public Timestamp getModifiedTime() {
		return this.modifiedTime;
	}

	public void setModifiedTime(Timestamp modifiedTime) {
		this.modifiedTime = modifiedTime;
	}

	public String getPending() {
		return this.pending;
	}

	public void setPending(String pending) {
		this.pending = pending;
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
	
	public BigDecimal getSubRoute() {
		return this.subRoute;
	}

	public void setSubRoute(BigDecimal subRoute) {
		this.subRoute = subRoute;
	}
	
	public Long getNextValue(EntityManager em) {
		
//		select pplscpj.routing_signatures_id.nextVal from DUAL;
//		select pplscpj.routing_signatures_id.currVal from DUAL;

		Query q = em.createNativeQuery("SELECT PPLSCPJ.ROUTING_SIGNATURES_ID.NEXTVAL FROM DUAL");

		return ((BigDecimal)q.getSingleResult()).longValue();
	}
	
	public List<SignatureOQES> getOQEs(EntityManager em){
		
		Query q = em.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
		q.setParameter("arg1", this.id);

		return q.getResultList();
		
	}

}