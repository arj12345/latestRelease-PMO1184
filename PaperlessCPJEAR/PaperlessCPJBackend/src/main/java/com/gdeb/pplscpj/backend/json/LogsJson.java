package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.Logs;

import java.sql.Timestamp;
import java.util.Date;

public class LogsJson {

    private long logId;
    private Timestamp logTime;
    private String xrefId;
    private String xrefSeq;
    private String processType;
    private String username;
    private String badge;
    private String type;
    private String errorCode;
    private String description;
    private String comments;
    private String priority;
    private String notes;

    public LogsJson(Logs jpa) {
        this.logId = jpa.getLogId();
        this.logTime = jpa.getLogTime();
        this.xrefId = jpa.getXrefId();
        this.xrefSeq = jpa.getXrefSeq();
        this.processType = jpa.getProcessType();
        this.username = jpa.getUsername();
        this.badge = jpa.getBadge();
        this.type = jpa.getType();
        this.errorCode = jpa.getErrorCode();
        this.description = jpa.getDescription();
        this.comments = jpa.getComments();
        this.priority = jpa.getPriority();
        this.notes = jpa.getNotes();
    }

    public long getLogId() {
        return logId;
    }
    public Timestamp getLogTime() {
        return logTime;
    }
    public String getXrefId() {
        return xrefId;
    }
    public String getXrefSeq() {
        return xrefSeq;
    }
    public String getProcessType() {
        return processType;
    }
    public String getUsername() {
        return username;
    }
    public String getBadge() {
        return badge;
    }
    public String getType() {
        return type;
    }
    public String getErrorCode() {
        return errorCode;
    }
    public String getDescription() {
        return description;
    }
    public String getComments() {
        return comments;
    }
    public String getPriority() {
        return priority;
    }
    public String getNotes() {
        return notes;
    }
}