package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.OverallData;

public class InitializeJointRequestJson {

	OverallData overallData;
	String lastModifiedString;
	
	public InitializeJointRequestJson(OverallData overallData, String lastModifiedString) {
		this.overallData = overallData;
		this.lastModifiedString = lastModifiedString;
	}

	public OverallData getOverallData() {
		return overallData;
	}

	public void setOverallData(OverallData overallData) {
		this.overallData = overallData;
	}

	public String getLastModified() {
		return lastModifiedString;
	}

	public void setLastModified(String lastModifiedString) {
		this.lastModifiedString = lastModifiedString;
	}
	
}
