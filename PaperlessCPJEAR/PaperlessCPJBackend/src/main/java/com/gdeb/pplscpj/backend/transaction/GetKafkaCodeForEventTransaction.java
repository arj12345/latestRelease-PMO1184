package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.GetKafkaCodeForEventRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;

public class GetKafkaCodeForEventTransaction extends Transaction{
	
	private byte[] content;
	private String output;
	
	public GetKafkaCodeForEventTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {
		
		GetKafkaCodeForEventRequestJson json = null;
		
		try {
		   json = gson.fromJson(toJson(content), GetKafkaCodeForEventRequestJson.class);
		} catch (Throwable e){
		}
		if(json == null){
			throw new BadRequestException("Form provided was improperly formatted.");
		}
		
		String action = json.getAction();
		String signType = json.getSignType();
		String signDetails = json.getSignDetails();
		String processType = json.getProcessType();
		
		Query query = em.createQuery("select a.eventCode from KafkaCode a where a.id.action = :arg1 and a.id.signType = :arg2"
				+ " and a.id.signDetails = :arg3 and a.id.processType = :arg4");

		query.setParameter("arg1", action);
		query.setParameter("arg2", signType);
		query.setParameter("arg3", signDetails);
		query.setParameter("arg4", processType);
		

		// Need to get a "List" when you get the query results, however this should always just be one record.
		List<String> eventCodeList = query.getResultList();
		
		String eventCode= "";
		
		if(eventCodeList!=null && eventCodeList.size()>0) {
			eventCode = eventCodeList.get(0);
		}
		else {
			throw new BadRequestException("Unable to find event code in the kafka code table"); 
		}
		
		SimpleResponse response = createResponse(eventCode);
		
		setOutput(response);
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
