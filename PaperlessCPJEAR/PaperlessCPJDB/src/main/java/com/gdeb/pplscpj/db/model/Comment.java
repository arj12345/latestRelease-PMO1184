package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the COMMENTS database table.
 * 
 */
@Entity
@Table(name="COMMENTS", schema="PPLSCPJ")
@NamedQuery(name="Comment.findAll", query="SELECT c FROM Comment c")
public class Comment implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private CommentPK id;

	private String badge;

	@Column(name="COMMENT_TYPE")
	private String commentType;

	private String comments;

	@Column(name="DEFICIENCY_CODE")
	private String deficiencyCode;

	@Column(name="DEFICIENCY_DESCRIPTION")
	private String deficiencyDescription;

	private String department;

	@Column(name="PROCESS_CODE")
	private String processCode;

	@Column(name="PROCESS_DESCRIPTION")
	private String processDescription;

	private String username;

	public Comment() {
	}

	public CommentPK getId() {
		return this.id;
	}

	public void setId(CommentPK id) {
		this.id = id;
	}

	public String getBadge() {
		return this.badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public String getCommentType() {
		return this.commentType;
	}

	public void setCommentType(String commentType) {
		this.commentType = commentType;
	}

	public String getComments() {
		return this.comments;
	}

	public void setComments(String comments) {
		this.comments = comments;
	}

	public String getDeficiencyCode() {
		return this.deficiencyCode;
	}

	public void setDeficiencyCode(String deficiencyCode) {
		this.deficiencyCode = deficiencyCode;
	}

	public String getDeficiencyDescription() {
		return this.deficiencyDescription;
	}

	public void setDeficiencyDescription(String deficiencyDescription) {
		this.deficiencyDescription = deficiencyDescription;
	}

	public String getDepartment() {
		return this.department;
	}

	public void setDepartment(String department) {
		this.department = department;
	}

	public String getProcessCode() {
		return this.processCode;
	}

	public void setProcessCode(String processCode) {
		this.processCode = processCode;
	}

	public String getProcessDescription() {
		return this.processDescription;
	}

	public void setProcessDescription(String processDescription) {
		this.processDescription = processDescription;
	}

	public String getUsername() {
		return this.username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	@Override
	public String toString() {
		return "Comment [id=" + id.toString() + ", comments=" + comments + ", department=" + department + ", username=" + username
				+ "]";
	}

}