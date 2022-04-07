package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.KafkaMessageRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.KafkaCode;
import com.gdeb.pplscpj.util.KafkaUtilities;
import com.gdeb.rest.client.HttpResponse;
import com.google.gson.JsonElement;

public class GetKafkaConsumerData extends Transaction {

	private String output;
	private String environment;
	private String auth;

	// environment will be used within url string. Valid params are dev, stg, prd
	public GetKafkaConsumerData(EntityManager em, SessionContext sc, String environment, String auth) {
		super(em, sc);
		this.environment = environment;
		this.auth = auth;
	}

	@Override
	public void execute() {

		System.out.println("Executing Kafka Get Consumer Data");

		SimpleResponse simpleResponse = null;

		String responseMessage = "";

		String eventCode = "";

		try {

//			String url = "https://ebdtw-stg.ebnet.gdeb.com/OCIKafka_Server/cpj/consume";
			
			String url = "https://ebdtw-" + environment + ".ebnet.gdeb.com/OCIKafka_Server/cpj/consume";
			
			if(environment.equals("UUID")) {
				url = "https://ebdtw-stg.ebnet.gdeb.com/OCIKafka_Server/Uuid/1";
			}
			
//			String url = "https://ebdtw-stg.ebnet.gdeb.com/OCIKafka_Server/Uuid/1";

			KafkaMessageRequestJson req = new KafkaMessageRequestJson();

			HttpResponse response = KafkaUtilities.getConsumerData(em, url, auth);

			int responseCode = response.getResponseCode();

			responseMessage = "Kafka Service returned a " + Integer.toString(responseCode) + " response code";
			
//			JsonElement je = toJson(response.getBody());
			
			System.out.println(response.getBody().toString());


			simpleResponse = createResponse(responseMessage + "-" + response.getBody().toString());

		} catch (Throwable e) {
		}

//		SimpleResponse response = createResponse(responseMessage);
		if (simpleResponse != null) {
			setOutput(simpleResponse);
		}
	}

	private SimpleResponse createResponse(String results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}
}
