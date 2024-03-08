package com.gdeb.pplscpj.backend.json;

import java.sql.Timestamp;

import javax.persistence.EmbeddedId;

import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.db.model.AttachmentPK;

public class AttachmentJson {

	@EmbeddedId
	private AttachmentPK id;
	private byte[] attachment;
	private String attachmentBlob;  //String type for BLOB to support executeSign and attachments list payload to SignatureOQESJson
	private String attachmentType;
	private String badge;
	private Timestamp createdTime;
	private String securityType;
	private String username;
	private String xrefSeq;
	private String routingType;
	private String processType;
	private String attachmentTitle;
	private String attachmentComment;
	private String attachmentFilename;
	private String status;
	private String modifiedBadge;
	private String modifiedComment;
	private Timestamp modifiedTime;
	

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
		this.processType = jpa.getProcessType();
		this.attachmentTitle = jpa.getAttachmentTitle();
		this.status = jpa.getStatus();
		this.modifiedBadge = jpa.getModifiedBadge();
		this.modifiedComment = jpa.getModifiedComment();
		this.modifiedTime = jpa.getModifiedTime();
	}

	/**
	 * @return the attachmentBlob
	 */
	public String getAttachmentBlob() {
		return attachmentBlob;
	}


	/**
	 * @param attachmentBlob the attachmentBlob to set
	 */
	public void setAttachmentBlob(String attachmentBlob) {
		this.attachmentBlob = attachmentBlob;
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

	public String getProcessType() {
		return processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getAttachmentTitle() {
		return attachmentTitle;
	}

	public void setAttachmentTitle(String attachmentTitle) {
		this.attachmentTitle = attachmentTitle;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getModifiedBadge() {
		return modifiedBadge;
	}

	public void setModifiedBadge(String modifiedBadge) {
		this.modifiedBadge = modifiedBadge;
	}

	public String getModifiedComment() {
		return modifiedComment;
	}

	public void setModifiedComment(String modifiedComment) {
		this.modifiedComment = modifiedComment;
	}

	public Timestamp getModifiedTime() {
		return modifiedTime;
	}

	public void setModifiedTime(Timestamp modifiedTime) {
		this.modifiedTime = modifiedTime;
	}
	
}
