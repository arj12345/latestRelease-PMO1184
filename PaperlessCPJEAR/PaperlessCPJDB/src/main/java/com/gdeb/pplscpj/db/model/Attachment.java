package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.math.BigDecimal;
import java.sql.Timestamp;


/**
 * The persistent class for the ATTACHMENTS database table.
 * 
 */
@Entity
@Table(name="ATTACHMENTS", schema="PPLSCPJ")
@NamedQuery(name="Attachment.findAll", query="SELECT a FROM Attachment a")
public class Attachment implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private AttachmentPK id;

	@Lob
	private byte[] attachment;

	@Column(name="ATTACHMENT_TYPE")
	private String attachmentType;

	private String badge;

	@Column(name="CREATED_TIME")
	private Timestamp createdTime;

	@Column(name="SECURITY_TYPE")
	private String securityType;

	@Column(name="SIGNATURE_ID")
	private BigDecimal signatureId;

	private String username;

	public Attachment() {
	}

	public AttachmentPK getId() {
		return this.id;
	}

	public void setId(AttachmentPK id) {
		this.id = id;
	}

	public byte[] getAttachment() {
		return this.attachment;
	}

	public void setAttachment(byte[] attachment) {
		this.attachment = attachment;
	}

	public String getAttachmentType() {
		return this.attachmentType;
	}

	public void setAttachmentType(String attachmentType) {
		this.attachmentType = attachmentType;
	}

	public String getBadge() {
		return this.badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public Timestamp getCreatedTime() {
		return this.createdTime;
	}

	public void setCreatedTime(Timestamp createdTime) {
		this.createdTime = createdTime;
	}

	public String getSecurityType() {
		return this.securityType;
	}

	public void setSecurityType(String securityType) {
		this.securityType = securityType;
	}

	public BigDecimal getSignatureId() {
		return this.signatureId;
	}

	public void setSignatureId(BigDecimal signatureId) {
		this.signatureId = signatureId;
	}

	public String getUsername() {
		return this.username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

}