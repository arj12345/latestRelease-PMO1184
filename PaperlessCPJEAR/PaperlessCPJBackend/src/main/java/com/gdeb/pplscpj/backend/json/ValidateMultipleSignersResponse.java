package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class ValidateMultipleSignersResponse {

	String condition;
	String remainingSignCount;
	String currentValidSignCount;
	List<String> badges;
	
	public ValidateMultipleSignersResponse(String condition, String remainingSignCount, List<String> badges, String currentValidSignCount) {
		this.condition = condition;
		this.remainingSignCount = remainingSignCount;
		this.currentValidSignCount = currentValidSignCount;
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

	public String getCurrentValidSignCount() {
		return currentValidSignCount;
	}

	public void setCurrentValidSignCount(String currentValidSignCount) {
		this.currentValidSignCount = currentValidSignCount;
	}

	public List<String> getBadges() {
		return badges;
	}

	public void setBadges(List<String> badges) {
		this.badges = badges;
	}
	
}
