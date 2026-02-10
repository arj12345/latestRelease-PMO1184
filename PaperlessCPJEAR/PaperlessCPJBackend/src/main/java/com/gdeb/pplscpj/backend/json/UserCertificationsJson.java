package com.gdeb.pplscpj.backend.json;

import java.sql.Date;

import com.gdeb.pplscpj.db.model.UserCertifications;
import com.gdeb.pplscpj.db.model.UserCertificationsPK;

public class UserCertificationsJson {
	private UserCertificationsPK id;
    private String course_title;
    private String certificationFamily;
    private String sectionTitle;
    private Date completionDate;
    private Date expiryDate;
    private Date scheduledCompletionDate;
    private String course_type;
    private String status;
    private long daysDue;
    
    public UserCertificationsJson(UserCertifications jpa) {
    	this.id = jpa.getId();
    	this.course_title = jpa.getCourse_title();
    	this.certificationFamily = jpa.getCertificationFamily();
    	this.sectionTitle = jpa.getSectionTitle();
    	this.completionDate = jpa.getCompletionDate();
    	this.expiryDate = jpa.getExpiryDate();
    	this.scheduledCompletionDate = jpa.getScheduledCompletionDate();
    	this.course_type = jpa.getCourse_type();
    	this.status = jpa.getStatus();
    	this.daysDue = jpa.getDaysDue();
    }

    

	public UserCertificationsPK getId() {
		return id;
	}



	public void setId(UserCertificationsPK id) {
		this.id = id;
	}



	public String getCourse_title() {
		return course_title;
	}

	public void setCourse_title(String course_title) {
		this.course_title = course_title;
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

	public String getCourse_type() {
		return course_type;
	}

	public void setCourse_type(String course_type) {
		this.course_type = course_type;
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
