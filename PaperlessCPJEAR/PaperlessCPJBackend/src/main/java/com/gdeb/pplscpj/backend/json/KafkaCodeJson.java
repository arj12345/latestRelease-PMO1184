package com.gdeb.pplscpj.backend.json;

import com.gdeb.pplscpj.db.model.KafkaCode;
import com.gdeb.pplscpj.db.model.KafkaCodePK;

public class KafkaCodeJson {
	
	private KafkaCodePK id;
	private String eventCode;
	private String eventDetails;
	private String url;
	
	public KafkaCodeJson(KafkaCode jpa) {
		this.id = jpa.getId();
		this.eventCode = jpa.getEventCode();
		this.eventDetails = jpa.getEventDetails();
		this.url = jpa.getUrl();
		
	}




}
