package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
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

	@Column(name="ATTACHMENT_COMMENT")
	private String attachmentComment;

	@Column(name="ATTACHMENT_FILENAME")
	private String attachmentFilename;

	@Column(name="ATTACHMENT_TYPE")
	private String attachmentType;

	private String badge;

	@Column(name="CREATED_TIME")
	private Timestamp createdTime;

	@Column(name="ROUTING_TYPE")
	private String routingType;

	@Column(name="SECURITY_TYPE")
	private String securityType;

	private String username;

	@Column(name="XREF_SEQ")
	private String xrefSeq;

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

	public String getAttachmentComment() {
		return this.attachmentComment;
	}

	public void setAttachmentComment(String attachmentComment) {
		this.attachmentComment = attachmentComment;
	}

	public String getAttachmentFilename() {
		return this.attachmentFilename;
	}

	public void setAttachmentFilename(String attachmentFilename) {
		this.attachmentFilename = attachmentFilename;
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

	public String getRoutingType() {
		return this.routingType;
	}

	public void setRoutingType(String routingType) {
		this.routingType = routingType;
	}

	public String getSecurityType() {
		return this.securityType;
	}

	public void setSecurityType(String securityType) {
		this.securityType = securityType;
	}

	public String getUsername() {
		return this.username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getXrefSeq() {
		return this.xrefSeq;
	}

	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}

}