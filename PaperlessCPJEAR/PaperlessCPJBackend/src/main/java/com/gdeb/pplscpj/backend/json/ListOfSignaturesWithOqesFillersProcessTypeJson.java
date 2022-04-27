package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class ListOfSignaturesWithOqesFillersProcessTypeJson {

	List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures;
	String stopLightStatus;
	boolean exclusionInspection;
	String action; // will be passed in as REWORK or CUT_CHIT
	
	public ListOfSignaturesWithOqesFillersProcessTypeJson(List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures, String stopLightStatus, boolean exclusionInspection) {
		this.listOfSignatures = listOfSignatures;
		this.stopLightStatus = stopLightStatus;
		this.exclusionInspection = exclusionInspection;
	}

	public List<SignatureWithOqesFillersAndProcessTypeJson> getListOfSignatures() {
		return listOfSignatures;
	}

	public void setListOfSignatures(List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures) {
		this.listOfSignatures = listOfSignatures;
	}

	public String getStopLightStatus() {
		return stopLightStatus;
	}

	public void setStopLightStatus(String stopLightStatus) {
		this.stopLightStatus = stopLightStatus;
	}

	public boolean isExclusionInspection() {
		return exclusionInspection;
	}

	public void setExclusionInspection(boolean exclusionInspection) {
		this.exclusionInspection = exclusionInspection;
	}

	public String getAction() {
		return action;
	}

	public void setAction(String action) {
		this.action = action;
	}
	
	
}
