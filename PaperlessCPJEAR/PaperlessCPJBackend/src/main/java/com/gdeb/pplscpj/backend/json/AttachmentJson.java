package com.gdeb.pplscpj.backend.json;

import java.math.BigDecimal;
import java.sql.Timestamp;

import javax.persistence.EmbeddedId;

import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.db.model.AttachmentPK;

public class AttachmentJson {

	@EmbeddedId
	private AttachmentPK id;
	private byte[] attachment;
	private String attachmentType;
	private String badge;
	private Timestamp createdTime;
	private String securityType;
	private BigDecimal signatureId;
	private String username;
	private String xrefSeq;
	private String routingType;
	private String attachmentComment;
	private String attachmentFilename;

	public AttachmentJson (Attachment jpa) {
		this.id = jpa.getId();
		this.attachment = jpa.getAttachment();
		this.attachmentType = jpa.getAttachmentType();
		this.badge = jpa.getBadge();
		this.createdTime = jpa.getCreatedTime();
		this.securityType = jpa.getSecurityType();
		this.username = jpa.getUsername();
		this.xrefSeq = jpa.getXrefSeq();
		this.routingType = jpa.getRoutingType();
		this.attachmentComment = jpa.getAttachmentComment();
		this.attachmentFilename = jpa.getAttachmentFilename();
	}

	public AttachmentPK getId() {
		return id;
	}

	public void setId(AttachmentPK id) {
		this.id = id;
	}

	public byte[] getAttachment() {
		return attachment;
	}

	public void setAttachment(byte[] attachment) {
		this.attachment = attachment;
	}

	public String getAttachmentType() {
		return attachmentType;
	}

	public void setAttachmentType(String attachmentType) {
		this.attachmentType = attachmentType;
	}

	public String getBadge() {
		return badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public Timestamp getCreatedTime() {
		return createdTime;
	}

	public void setCreatedTime(Timestamp createdTime) {
		this.createdTime = createdTime;
	}

	public String getSecurityType() {
		return securityType;
	}

	public void setSecurityType(String securityType) {
		this.securityType = securityType;
	}

	public BigDecimal getSignatureId() {
		return signatureId;
	}

	public void setSignatureId(BigDecimal signatureId) {
		this.signatureId = signatureId;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getXrefSeq() {
		return xrefSeq;
	}

	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}

	public String getAttachmentComment() {
		return attachmentComment;
	}

	public void setAttachmentComment(String attachmentComment) {
		this.attachmentComment = attachmentComment;
	}

	public String getRoutingType() {
		return routingType;
	}

	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}

	public String getAttachmentFilename() {
		return attachmentFilename;
	}

	public void setAttachmentFilename(String attachmentFilename) {
		this.attachmentFilename = attachmentFilename;
	}
	
}
