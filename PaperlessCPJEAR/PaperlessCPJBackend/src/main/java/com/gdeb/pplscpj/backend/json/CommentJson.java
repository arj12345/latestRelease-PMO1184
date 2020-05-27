package com.gdeb.pplscpj.backend.json;

//import java.sql.Timestamp;
import java.util.Date;


import com.gdeb.pplscpj.db.model.Comment;
import com.gdeb.pplscpj.db.model.CommentPK;

public class CommentJson {

	private String xrefId;
	private String xrefSeq;
	private String badge;
	private Date dateTime;
	
	private String comments;
	private String department;
	private String username;

	public CommentJson(Comment jpa) {
		CommentPK pk = jpa.getId();
		this.xrefId = pk.getXrefId();
		this.xrefSeq = pk.getXrefSeq();
		this.badge = pk.getBadge();
		this.dateTime = pk.getDateTime();
		this.comments = jpa.getComments();
		this.department = jpa.getDepartment();
		this.username = jpa.getUsername();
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

	public Date getDateTime() {
		return dateTime;
	}

	public void setDateTime(Date dateTime) {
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
}
