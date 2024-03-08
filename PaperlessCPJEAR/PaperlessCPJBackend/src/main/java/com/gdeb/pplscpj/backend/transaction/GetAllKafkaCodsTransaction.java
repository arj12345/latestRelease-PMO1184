package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.GetKafkaCodeForEventRequestJson;
import com.gdeb.pplscpj.backend.json.KafkaCodeJson;
import com.gdeb.pplscpj.backend.json.RoutingJson;
import com.gdeb.pplscpj.backend.json.RoutingsSummaryJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.UsefulInfoJson;
import com.gdeb.pplscpj.db.model.KafkaCode;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.UsefulInfo;

public class GetAllKafkaCodsTransaction extends Transaction{
	
	private final String KAFKA_CODES_QUERY = "SELECT A FROM KafkaCode A";

	private String output;
	
	public GetAllKafkaCodsTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(KAFKA_CODES_QUERY);
		
		List<KafkaCode> resultList = query.getResultList();
		List<KafkaCodeJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
	}
	
	private List<KafkaCodeJson> convert(List<KafkaCode> results) {
		List<KafkaCodeJson> output = new ArrayList<>();
		for(KafkaCode r : results){
			output.add(new KafkaCodeJson(r));
		}
		
		return output;
	}	

	private SimpleResponse createResponse(List<KafkaCodeJson> results) {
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
