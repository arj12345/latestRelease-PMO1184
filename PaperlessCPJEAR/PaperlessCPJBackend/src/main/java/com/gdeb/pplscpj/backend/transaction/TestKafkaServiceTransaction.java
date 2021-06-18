package com.gdeb.pplscpj.backend.transaction;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.KafkaMessageRequestJson;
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
		
		KafkaMessageRequestJson req = new KafkaMessageRequestJson();
		req.setId("");
		req.setBadge("99999");
		req.setXref("TestXREF");
		req.setSequence("01");
		req.setEvent_category("P2");
		req.setEvent_code("1");
		req.setForeman_code("TestFC");
		req.setDepartment("604");
		req.setSupervisor_badge("99990");
		req.setLead_trade("TestLT");
		req.setShip("Ship");
		req.setWork_order("workOrder");
		req.setItem_designator_type("testDesType");
		req.setItem_designator("testDes");
		req.setCreator("");
		req.setCreated("");
		
		HttpResponse kafkaResponse = KafkaUtilities.createKafkaMessage(em, req);
		
//		if(url == null || url == "") {
//			url = "No URL was found for the given action";
//		}
		
		int responseCode = kafkaResponse.getResponseCode();
		
		String message = "Kafka Service returned a " + Integer.toString(responseCode) + " response code";
		
		SimpleResponse response = createResponse(message);
		setOutput(response);
	}

	private SimpleResponse createResponse(String results) {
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
