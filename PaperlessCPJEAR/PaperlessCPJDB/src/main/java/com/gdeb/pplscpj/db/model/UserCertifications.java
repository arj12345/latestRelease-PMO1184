package com.gdeb.pplscpj.db.model;

import java.sql.Date;

import javax.persistence.Column;
import javax.persistence.EmbeddedId;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.NamedQuery;
import javax.persistence.Table;

@Entity
@Table(name="USER_CERTIFICATION", schema="PPLSCPJ")
@NamedQuery(name="UserCertifications.findAll", query="SELECT a FROM UserCertifications a")
//@Immutable
public class UserCertifications {
    
	@EmbeddedId
    private UserCertificationsPK id;
 
    private String course_title;
    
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
    
    private String course_type;
    
    private String status;
    
    @Column(name="DAYS_DUE")
    private long daysDue;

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
