package com.gdeb.pplscpj.backend.json;

import java.sql.Date;

import com.gdeb.pplscpj.db.model.UserTraining;

public class UserTrainingJson {
	private String badge;
    private String courseCode;
    private String title;
    private String certificationFamily;
    private String sectionTitle;
    private Date completionDate;
    private Date expiryDate;
    private Date scheduledCompletionDate;
    private String enrolled;
    private String status;
    private long daysDue;
    
    public UserTrainingJson(UserTraining jpa) {
    	this.badge = jpa.getBadge();
    	this.courseCode = jpa.getCourseCode();
    	this.title = jpa.getTitle();
    	this.certificationFamily = jpa.getCertificationFamily();
    	this.sectionTitle = jpa.getSectionTitle();
    	this.completionDate = jpa.getCompletionDate();
    	this.expiryDate = jpa.getExpiryDate();
    	this.scheduledCompletionDate = jpa.getScheduledCompletionDate();
    	this.enrolled = jpa.getEnrolled();
    	this.status = jpa.getStatus();
    	this.daysDue = jpa.getDaysDue();
    }

	public String getBadge() {
		return badge;
	}

	public void setBadge(String badge) {
		this.badge = badge;
	}

	public String getCourseCode() {
		return courseCode;
	}

	public void setCourseCode(String courseCode) {
		this.courseCode = courseCode;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getCertificationFamily() {
		return certificationFamily;
	}

	public void setCertificationFamily(String certificationFamily) {
		this.certificationFamily = certificationFamily;
	}

	public String getSectionTitle() {
		return sectionTitle;
	}

	public void setSectionTitle(String sectionTitle) {
		this.sectionTitle = sectionTitle;
	}

	public Date getCompletionDate() {
		return completionDate;
	}

	public void setCompletionDate(Date completionDate) {
		this.completionDate = completionDate;
	}

	public Date getExpiryDate() {
		return expiryDate;
	}

	public void setExpiryDate(Date expiryDate) {
		this.expiryDate = expiryDate;
	}

	public Date getScheduledCompletionDate() {
		return scheduledCompletionDate;
	}

	public void setScheduledCompletionDate(Date scheduledCompletionDate) {
		this.scheduledCompletionDate = scheduledCompletionDate;
	}

	public String getEnrolled() {
		return enrolled;
	}

	public void setEnrolled(String enrolled) {
		this.enrolled = enrolled;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public long getDaysDue() {
		return daysDue;
	}

	public void setDaysDue(long daysDue) {
		this.daysDue = daysDue;
	}
    
    
}
