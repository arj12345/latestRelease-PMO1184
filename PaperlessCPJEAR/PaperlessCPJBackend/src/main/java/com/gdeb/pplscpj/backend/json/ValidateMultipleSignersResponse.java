package com.gdeb.pplscpj.backend.json;

public class ValidateMultipleSignersResponse {

	String condition;
	String remainingSignCount;
	
	public ValidateMultipleSignersResponse(String condition, String remainingSignCount) {
		this.condition = condition;
		this.remainingSignCount = remainingSignCount;
	}

	public String getCondition() {
		return condition;
	}

	public void setCondition(String condition) {
		this.condition = condition;
	}

	public String getRemainingSignCount() {
		return remainingSignCount;
	}

	public void setRemainingSignCount(String remainingSignCount) {
		this.remainingSignCount = remainingSignCount;
	}
	
}
