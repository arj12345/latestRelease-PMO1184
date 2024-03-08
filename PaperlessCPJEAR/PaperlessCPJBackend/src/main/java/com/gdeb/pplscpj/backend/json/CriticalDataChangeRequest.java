package com.gdeb.pplscpj.backend.json;

public class CriticalDataChangeRequest {

	private String signoffOption;
	private String comment;
	private CriticalChangeOqeFieldListJson oqeFieldList;
	
	public CriticalDataChangeRequest () {
		
	}
	
	public CriticalDataChangeRequest (String signoffOption, String comment, CriticalChangeOqeFieldListJson oqeFieldList) {
		this.signoffOption = signoffOption;
		this.comment = comment;
		this.oqeFieldList = oqeFieldList;
	}

	public String getSignoffOption() {
		return signoffOption;
	}

	public void setSignoffOption(String signoffOption) {
		this.signoffOption = signoffOption;
	}

	public String getComment() {
		return comment;
	}

	public void setComment(String comment) {
		this.comment = comment;
	}

	public CriticalChangeOqeFieldListJson getOqeFieldList() {
		return oqeFieldList;
	}

	public void setOqeFieldList(CriticalChangeOqeFieldListJson oqeFieldList) {
		this.oqeFieldList = oqeFieldList;
	}
	
}
