package com.gdeb.pplscpj.backend.json;

public class CriticalChangeOqeFieldItemJson {

	private String labelName;
	private String legacyName;
	private String required;
	private String value;
	private String length;
	private String sequence;
	
	public CriticalChangeOqeFieldItemJson () {
		
	}
	
	public CriticalChangeOqeFieldItemJson (String labelName, String legacyName, String required, String value, String length, String sequence) {
		this.labelName = labelName;
		this.legacyName = legacyName;
		this.required = required;
		this.value = value;
		this.length = length;
		this.sequence = sequence;
	}

	public String getLabelName() {
		return labelName;
	}

	public void setLabelName(String labelName) {
		this.labelName = labelName;
	}

	public String getLegacyName() {
		return legacyName;
	}

	public void setLegacyName(String legacyName) {
		this.legacyName = legacyName;
	}

	public String getRequired() {
		return required;
	}

	public void setRequired(String required) {
		this.required = required;
	}

	public String getValue() {
		return value;
	}

	public void setValue(String value) {
		this.value = value;
	}

	public String getLength() {
		return length;
	}

	public void setLength(String length) {
		this.length = length;
	}

	public String getSequence() {
		return sequence;
	}

	public void setSequence(String sequence) {
		this.sequence = sequence;
	}
	
	
}
