package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.Authorization;
import com.gdeb.pplscpj.db.model.AuthorizationPK;

public class AuthorizationJson {

	private AuthorizationPK id;
	private String rolesAllowed;
	private String validationChecks;
	
	public AuthorizationJson(Authorization jpa) {
		this.id = jpa.getId();
		this.rolesAllowed = jpa.getRolesAllowed();
		this.validationChecks = jpa.getValidationChecks();
	}

	public AuthorizationPK getId() {
		return id;
	}

	public void setId(AuthorizationPK id) {
		this.id = id;
	}

	public String getRolesAllowed() {
		return rolesAllowed;
	}

	public void setRolesAllowed(String rolesAllowed) {
		this.rolesAllowed = rolesAllowed;
	}

	public String getValidationChecks() {
		return validationChecks;
	}

	public void setValidationChecks(String validationChecks) {
		this.validationChecks = validationChecks;
	}
	
}
