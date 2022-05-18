package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;
import java.sql.Timestamp;


/**
 * The persistent class for the OVERRIDES database table.
 * 
 */
@Entity
@Table(name="OVERRIDES", schema="PPLSCPJ")
@NamedQuery(name="Overrides.findAll", query="SELECT o FROM Overrides o")
public class Overrides implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private OverridesPK id;

	private String active;

	@Column(name="DISABLED_USERNAME")
	private String disabledUsername;

	@Column(name="DISABLED_BADGE")
	private String disabledBadge;

	@Column(name="DISABLED_TIME")
	private Timestamp disabledTime;

	@Column(name="ENABLED_BADGE")
	private String enabledBadge;

	@Column(name="ENABLED_TIME")
	private Timestamp enabledTime;

	@Column(name="ENABLED_USERNAME")
	private String enabledUsername;

	@Column(name="OVERRIDE_COMMENT")
	private String overrideComment;

	private String username;

	@Column(name="VALIDATION_TYPE")
	private String validationType;

	public Overrides() {
	}

	public OverridesPK getId() {
		return this.id;
	}

	public void setId(OverridesPK id) {
		this.id = id;
	}

	public String getActive() {
		return this.active;
	}

	public void setActive(String active) {
		this.active = active;
	}

	public String getDisabledUsername() {
		return this.disabledUsername;
	}

	public void setDisabledUsername(String disabledUsername) {
		this.disabledUsername = disabledUsername;
	}

	public String getDisabledBadge() {
		return this.disabledBadge;
	}

	public void setDisabledBadge(String disabledBadge) {
		this.disabledBadge = disabledBadge;
	}

	public Timestamp getDisabledTime() {
		return this.disabledTime;
	}

	public void setDisabledTime(Timestamp disabledTime) {
		this.disabledTime = disabledTime;
	}

	public String getEnabledBadge() {
		return this.enabledBadge;
	}

	public void setEnabledBadge(String enabledBadge) {
		this.enabledBadge = enabledBadge;
	}

	public Timestamp getEnabledTime() {
		return this.enabledTime;
	}

	public void setEnabledTime(Timestamp enabledTime) {
		this.enabledTime = enabledTime;
	}

	public String getEnabledUsername() {
		return this.enabledUsername;
	}

	public void setEnabledUsername(String enabledUsername) {
		this.enabledUsername = enabledUsername;
	}

	public String getOverrideComment() {
		return this.overrideComment;
	}

	public void setOverrideComment(String overrideComment) {
		this.overrideComment = overrideComment;
	}

	public String getUsername() {
		return this.username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getValidationType() {
		return this.validationType;
	}

	public void setValidationType(String validationType) {
		this.validationType = validationType;
	}

}