package com.gdeb.pplscpj.backend.json;

public class CheckForPermissionsResponse {
	private String isSuperUser;
	private String isAuthorizedForAttDelete;
	private String isAuthorizedForAttAdd;
	private String isAuthorizedForCutChit;
	private String isAuthorizedForRework;
	private String isAuthorizedForEditorial;
	private String isAuthorizedForAnyOverrides;
	
	public CheckForPermissionsResponse(String isSuperUser, String isAuthorizedForAttDelete, String isAuthorizedForAttAdd, String isAuthorizedForCutChit, String isAuthorizedForRework, String isAuthorizedForEditorial, String isAuthorizedForAnyOverrides) {
		this.isSuperUser = isSuperUser;
		this.isAuthorizedForAttDelete = isAuthorizedForAttDelete;
		this.isAuthorizedForAttAdd = isAuthorizedForAttAdd;
		this.isAuthorizedForCutChit = isAuthorizedForCutChit;
		this.isAuthorizedForRework = isAuthorizedForRework;
		this.isAuthorizedForEditorial = isAuthorizedForEditorial;
		this.isAuthorizedForAnyOverrides = isAuthorizedForAnyOverrides;
	}

	public String getIsSuperUser() {
		return isSuperUser;
	}

	public void setIsSuperUser(String isSuperUser) {
		this.isSuperUser = isSuperUser;
	}

	public String getIsAuthorizedForAttDelete() {
		return isAuthorizedForAttDelete;
	}

	public void setIsAuthorizedForAttDelete(String isAuthorizedForAttDelete) {
		this.isAuthorizedForAttDelete = isAuthorizedForAttDelete;
	}

	public String getIsAuthorizedForAttAdd() {
		return isAuthorizedForAttAdd;
	}

	public void setIsAuthorizedForAttAdd(String isAuthorizedForAttAdd) {
		this.isAuthorizedForAttAdd = isAuthorizedForAttAdd;
	}

	public String getIsAuthorizedForCutChit() {
		return isAuthorizedForCutChit;
	}

	public void setIsAuthorizedForCutChit(String isAuthorizedForCutChit) {
		this.isAuthorizedForCutChit = isAuthorizedForCutChit;
	}

	public String getIsAuthorizedForRework() {
		return isAuthorizedForRework;
	}

	public void setIsAuthorizedForRework(String isAuthorizedForRework) {
		this.isAuthorizedForRework = isAuthorizedForRework;
	}

	public String getIsAuthorizedForEditorial() {
		return isAuthorizedForEditorial;
	}

	public void setIsAuthorizedForEditorial(String isAuthorizedForEditorial) {
		this.isAuthorizedForEditorial = isAuthorizedForEditorial;
	}

	public String getIsAuthorizedForAnyOverrides() {
		return isAuthorizedForAnyOverrides;
	}

	public void setIsAuthorizedForAnyOverrides(String isAuthorizedForAnyOverrides) {
		this.isAuthorizedForAnyOverrides = isAuthorizedForAnyOverrides;
	}
}
