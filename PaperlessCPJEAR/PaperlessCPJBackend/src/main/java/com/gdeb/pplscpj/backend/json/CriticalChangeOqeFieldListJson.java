package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class CriticalChangeOqeFieldListJson {
	private List<CriticalChangeOqeFieldItemJson> oqeField;

	public CriticalChangeOqeFieldListJson () {
		
	}
	
	public CriticalChangeOqeFieldListJson (List<CriticalChangeOqeFieldItemJson> oqeField) {
		this.oqeField = oqeField;
	}
	
	public List<CriticalChangeOqeFieldItemJson> getOqeField() {
		return oqeField;
	}

	public void setOqeField(List<CriticalChangeOqeFieldItemJson> oqeField) {
		this.oqeField = oqeField;
	}
	
}
