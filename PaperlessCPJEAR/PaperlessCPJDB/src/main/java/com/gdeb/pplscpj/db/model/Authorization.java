package com.gdeb.pplscpj.db.model;

import java.io.Serializable;
import javax.persistence.*;


/**
 * The persistent class for the "AUTHORIZATION" database table.
 * 
 */
@Entity
@Table(name="\"AUTHORIZATION\"", schema="PPLSCPJ")
@NamedQuery(name="Authorization.findAll", query="SELECT a FROM Authorization a")
public class Authorization implements Serializable {
	private static final long serialVersionUID = 1L;

	@EmbeddedId
	private AuthorizationPK id;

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