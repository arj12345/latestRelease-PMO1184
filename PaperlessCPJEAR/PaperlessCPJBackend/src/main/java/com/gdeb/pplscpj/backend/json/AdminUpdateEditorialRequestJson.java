package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class AdminUpdateEditorialRequestJson {

	
	private List<SignWithOqesRequestJson> signaturesWithOqesAndFillers;
	
	public AdminUpdateEditorialRequestJson(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers) {
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
	}

	public List<SignWithOqesRequestJson> getSignaturesWithOqesAndFillers() {
		return signaturesWithOqesAndFillers;
	}

	public void setSignaturesWithOqesAndFillers(List<SignWithOqesRequestJson> signaturesWithOqesAndFillers) {
		this.signaturesWithOqesAndFillers = signaturesWithOqesAndFillers;
	}

}
