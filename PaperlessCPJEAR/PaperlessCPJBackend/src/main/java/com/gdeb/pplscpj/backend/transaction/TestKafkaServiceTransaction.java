package com.gdeb.pplscpj.backend.transaction;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.util.KafkaUtilities;
import com.gdeb.rest.client.HttpResponse;

public class TestKafkaServiceTransaction extends Transaction{

	private String output;
	
	public TestKafkaServiceTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		//String url = KafkaUtilities.checkForKafkaURL(em, "FIT", "S", "Regular", "P2");
		
		HttpResponse kafkaResponse = KafkaUtilities.createKafkaMessage(em);
		
//		if(url == null || url == "") {
//			url = "No URL was found for the given action";
//		}
		
		SimpleResponse response = createResponse(kafkaResponse);
		setOutput(response);
	}

	private SimpleResponse createResponse(HttpResponse results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}
	
	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
	}
	
	@Override
	public String getOutput() {
		return output;
	}

}
