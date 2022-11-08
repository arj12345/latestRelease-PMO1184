package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.OverallData;

public class InitializeJointRequestJson {

	OverallData overallData;
	String lastModifiedString;
	String rtType;
	String info;

	public InitializeJointRequestJson(OverallData overallData, String lastModifiedString, String rtType,  String info) {
		this.overallData = overallData;
		this.lastModifiedString = lastModifiedString;
		this.rtType = rtType;
		this.info = info;
	}

	/**
	 * @return the info
	 */
	public String getInfo() {
		return info;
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

	public String getRTType() {
		return rtType;
	}

	
}
