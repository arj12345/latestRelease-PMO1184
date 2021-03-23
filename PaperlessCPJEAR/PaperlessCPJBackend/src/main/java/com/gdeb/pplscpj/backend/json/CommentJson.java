package com.gdeb.pplscpj.backend.json;

import java.sql.Timestamp;

import javax.persistence.Column;

import com.gdeb.pplscpj.db.model.Comment;
import com.gdeb.pplscpj.db.model.CommentPK;

public class CommentJson {
	
	private String xrefId;
	private String xrefSeq;
	private String badge;
	private Timestamp dateTime;
	
	private String comments;
	private String department;
	private String username;
	private String processCode;
	private String deficiencyCode;
	private String processDescription;
	private String deficiencyDescription;
	private String commentType;

	public CommentJson(Comment jpa) {
		CommentPK pk = jpa.getId();
		this.xrefId = pk.getXrefId();
		this.xrefSeq = pk.getXrefSeq();
		this.dateTime = pk.getCreatedTime();
		this.badge = jpa.getBadge();
		this.comments = jpa.getComments();
		this.department = jpa.getDepartment();
		this.username = jpa.getUsername();
		this.processCode = jpa.getProcessCode();
		this.processDescription = jpa.getProcessDescription();
		this.deficiencyCode = jpa.getDeficiencyCode();
		this.deficiencyDescription = jpa.getDeficiencyDescription();
		this.commentType = jpa.getCommentType();
	}

	public String getXrefId() {
		return xrefId;
	}

	public void setXrefId(String xrefId) {
		this.xrefId = xrefId;
	}

	public String getXrefSeq() {
		return xrefSeq;
	}

	public void setXrefSeq(String xrefSeq) {
		this.xrefSeq = xrefSeq;
	}

	public String getBadge() {
		return badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public Timestamp getDateTime() {
		return dateTime;
	}

	public void setDateTime(Timestamp dateTime) {
		this.dateTime = dateTime;
	}

	public String getComments() {
		return comments;
	}

	public void setComments(String comments) {
		this.comments = comments;
	}

	public String getDepartment() {
		return department;
	}

	public void setDepartment(String department) {
		this.department = department;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	/**
	 * @return the processCode
	 */
	public String getProcessCode() {
		return processCode;
	}

	/**
	 * @param processCode the processCode to set
	 */
	public void setProcessCode(String processCode) {
		this.processCode = processCode;
	}

	/**
	 * @return the deficiencyCode
	 */
	public String getDeficiencyCode() {
		return deficiencyCode;
	}

	/**
	 * @param deficiencyCode the deficiencyCode to set
	 */
	public void setDeficiencyCode(String deficiencyCode) {
		this.deficiencyCode = deficiencyCode;
	}

	/**
	 * @return the processDescription
	 */
	public String getProcessDescription() {
		return processDescription;
	}

	/**
	 * @param processDescription the processDescription to set
	 */
	public void setProcessDescription(String processDescription) {
		this.processDescription = processDescription;
	}

	/**
	 * @return the deficiencyDescription
	 */
	public String getDeficiencyDescription() {
		return deficiencyDescription;
	}

	/**
	 * @param deficiencyDescription the deficiencyDescription to set
	 */
	public void setDeficiencyDescription(String deficiencyDescription) {
		this.deficiencyDescription = deficiencyDescription;
	}

	/**
	 * @return the commentType
	 */
	public String getCommentType() {
		return commentType;
	}

	/**
	 * @param commentType the commentType to set
	 */
	public void setCommentType(String commentType) {
		this.commentType = commentType;
	}
}
