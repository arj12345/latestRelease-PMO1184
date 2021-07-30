package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class ListOfSignaturesWithOqesFillersProcessTypeJson {

	List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures;
	
	public ListOfSignaturesWithOqesFillersProcessTypeJson(List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures) {
		this.listOfSignatures = listOfSignatures;
	}

	public List<SignatureWithOqesFillersAndProcessTypeJson> getListOfSignatures() {
		return listOfSignatures;
	}

	public void setListOfSignatures(List<SignatureWithOqesFillersAndProcessTypeJson> listOfSignatures) {
		this.listOfSignatures = listOfSignatures;
	}
	
	
}
