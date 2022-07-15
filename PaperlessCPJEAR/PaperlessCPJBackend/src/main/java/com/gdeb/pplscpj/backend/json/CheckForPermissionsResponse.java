package com.gdeb.pplscpj.backend.json;

public class CheckForPermissionsResponse {
	private String isSuperUser;
	private String isAuthorizedForAttDelete;
	private String isAuthorizedForAttAdd;
	
	public CheckForPermissionsResponse(String isSuperUser, String isAuthorizedForAttDelete, String isAuthorizedForAttAdd) {
		this.isSuperUser = isSuperUser;
		this.isAuthorizedForAttDelete = isAuthorizedForAttDelete;
		this.isAuthorizedForAttAdd = isAuthorizedForAttAdd;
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
}
