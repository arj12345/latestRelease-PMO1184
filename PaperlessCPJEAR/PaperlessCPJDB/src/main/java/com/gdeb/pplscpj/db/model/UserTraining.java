package com.gdeb.pplscpj.db.model;

import java.sql.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.NamedQuery;
import javax.persistence.Table;

@Entity
@Table(name="USER_TRAINING", schema="PPLSCPJ")
@NamedQuery(name="UserTraining.findAll", query="SELECT a FROM UserTraining a")
//@Immutable
public class UserTraining {
 
    
    private String badge;
    
    @Id //this is probably not the actual PK, but JPA requires a PK on the object
    @Column(name="COURSE_CODE")
    private String courseCode;
 
    private String title;
    
    @Column(name="CERTIFICATION_FAMILY")
    private String certificationFamily;
    
    @Column(name="SECTION_TITLE")
    private String sectionTitle;
    
    @Column(name="COMPLETION_DATE")
    private Date completionDate;
 
    @Column(name="EXPIRY_DATE")
    private Date expiryDate;
    
    @Column(name="SCHEDULED_COMPLETION_DATE")
    private Date scheduledCompletionDate;
    
    private String enrolled;
    
    private String status;
    
    @Column(name="DAYS_DUE")
    private long daysDue;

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
