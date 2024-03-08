package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class ListOfSignaturesWithOqesFillersProcessTypeJson {

	List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures;
	String stopLightStatus;
	String jointType;
	String leadTrade;
	String specialCondition;
	boolean exclusionInspection;
	String action; // will be passed in as REWORK or CUT_CHIT
	
	public ListOfSignaturesWithOqesFillersProcessTypeJson(List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures, String stopLightStatus, boolean exclusionInspection, String action, String leadTrade, String jointType, String specialCondition) {
		this.listOfSignatures = listOfSignatures;
		this.stopLightStatus = stopLightStatus;
		this.exclusionInspection = exclusionInspection;
		this.leadTrade = leadTrade;
		this.jointType = jointType;
		this.specialCondition = specialCondition;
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

	public String getJointType() {
		return jointType;
	}

	public void setJointType(String jointType) {
		this.jointType = jointType;
	}

	public String getLeadTrade() {
		return leadTrade;
	}

	public void setLeadTrade(String leadTrade) {
		this.leadTrade = leadTrade;
	}

	public String getSpecialCondition() {
		return specialCondition;
	}

	public void setSpecialCondition(String specialCondition) {
		this.specialCondition = specialCondition;
	}
	
	
}
