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
		String message = "";
		
		String url = KafkaUtilities.checkForKafkaURL(em, "FIT", "S", "Regular", "P2");
		
		KafkaMessageRequestJson req = new KafkaMessageRequestJson();
		req.setBadge("136911");
		req.setXref("ABCDEF");
		req.setSequence("01");
		req.setEvent_category("P2");
		req.setEvent_code("P2_WELDQUAL_VALIDATION");
		req.setEvent_details("TEST");
		req.setForeman_code("123");
		req.setDepartment("604");
		req.setSupervisor_badge("143353");
		req.setLead_trade("901");
		req.setShip("Ship");
		req.setWork_order("GQ001234");
		req.setItem_designator_type("JOINT_NUMBER");
		req.setItem_designator("Y");
		req.setCreator("TEST"); //eventually this will need to be null, currently a bug where it is required

		
		
		String testBody = Chason.getGson().toJson(req);
		System.out.println(testBody);
		
		if(url == null || url == "") {
			message = "No URL was found for the given action";
		}
		else {
			HttpResponse kafkaResponse = KafkaUtilities.createKafkaMessage(em, req, url);

			//String testBody2 = Chason.getGson().toJson(kafkaResponse.getBody());
			//System.out.println("TESTING KAFKA!!!");
			//System.out.println(testBody2);
			
			int responseCode = kafkaResponse.getResponseCode();
			
			message = "Kafka Service returned a " + Integer.toString(responseCode) + " response code";
		}
		
		
		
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
