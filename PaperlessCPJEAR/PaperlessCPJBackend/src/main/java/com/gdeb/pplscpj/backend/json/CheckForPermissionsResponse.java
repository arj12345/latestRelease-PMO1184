package com.gdeb.pplscpj.backend.json;

public class CheckForPermissionsResponse {
	private String isSuperUser;
	private String isAuthorizedForAttDelete;
	
	public CheckForPermissionsResponse(String isSuperUser, String isAuthorizedForAttDelete) {
		this.isSuperUser = isSuperUser;
		this.isAuthorizedForAttDelete = isAuthorizedForAttDelete;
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
}
