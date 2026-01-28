package com.gdeb.pplscpj.db.model;

import javax.persistence.*;
import java.io.Serializable;
import java.sql.Timestamp;
import java.util.Date;

@Entity
@Table(name = "LOGS", schema = "PPLSCPJ")
@NamedQuery(name = "Logs.findAll", query = "SELECT l FROM Logs l")
public class Logs implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @Column(name = "LOG_ID")
    private long logId;

    @Column(name = "LOG_TIME")
    private Timestamp logTime;

    @Column(name = "XREF_ID")
    private String xrefId;

    @Column(name = "XREF_SEQ")
    private String xrefSeq;

    @Column(name = "PROCESS_TYPE")
    private String processType;

    private String username;
    private String badge;
    private String type;

    @Column(name = "ERROR_CODE")
    private String errorCode;

    private String description;
    private String comments;
    private String priority;
    private String notes;

    public Logs() {}

    public long getLogId() {
        return logId;
    }

    public void setLogId(long logId) {
        this.logId = logId;
    }

    public Timestamp getLogTime() {
        return logTime;
    }

    public void setLogTime(Timestamp logTime) {
        this.logTime = logTime;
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

    public String getProcessType() {
        return processType;
    }

    public void setProcessType(String processType) {
        this.processType = processType;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getBadge() {
        return badge;
    }

    public void setBadge(String badge) {
        this.badge = badge;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(String errorCode) {
        this.errorCode = errorCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}