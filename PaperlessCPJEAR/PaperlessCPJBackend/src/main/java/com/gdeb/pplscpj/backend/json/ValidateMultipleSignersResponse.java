package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class ValidateMultipleSignersResponse {

	String condition;
	String remainingSignCount;
	List<String> badges;
	
	public ValidateMultipleSignersResponse(String condition, String remainingSignCount, List<String> badges) {
		this.condition = condition;
		this.remainingSignCount = remainingSignCount;
		this.badges = badges;
	}
	
	public ValidateMultipleSignersResponse() {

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

	public List<String> getBadges() {
		return badges;
	}

	public void setBadges(List<String> badges) {
		this.badges = badges;
	}
	
}
