package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the "AUTHORIZATION" database table.
 * 
 */
@Entity
@Table(name="\"AUTHORIZATION\"")
@NamedQuery(name="Authorization.findAll", query="SELECT a FROM Authorization a")
public class Authorization implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private AuthorizationPK id;

	@Column(name="PROCESS_TYPE")
	private String processType;

	@Column(name="ROLES_ALLOWED")
	private String rolesAllowed;

	@Column(name="VALIDATION_CHECKS")
	private String validationChecks;

	public Authorization() {
	}

	public AuthorizationPK getId() {
		return this.id;
	}

	public void setId(AuthorizationPK id) {
		this.id = id;
	}

	public String getProcessType() {
		return this.processType;
	}

	public void setProcessType(String processType) {
		this.processType = processType;
	}

	public String getRolesAllowed() {
		return this.rolesAllowed;
	}

	public void setRolesAllowed(String rolesAllowed) {
		this.rolesAllowed = rolesAllowed;
	}

	public String getValidationChecks() {
		return this.validationChecks;
	}

	public void setValidationChecks(String validationChecks) {
		this.validationChecks = validationChecks;
	}

}