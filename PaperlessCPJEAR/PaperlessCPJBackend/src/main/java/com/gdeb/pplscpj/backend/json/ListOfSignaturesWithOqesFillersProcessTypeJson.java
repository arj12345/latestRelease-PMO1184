package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class ListOfSignaturesWithOqesFillersProcessTypeJson {

	List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures;
	String stopLightStatus;
	
	public ListOfSignaturesWithOqesFillersProcessTypeJson(List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures, String stopLightStatus) {
		this.listOfSignatures = listOfSignatures;
		this.stopLightStatus = stopLightStatus;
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
	
	
}
