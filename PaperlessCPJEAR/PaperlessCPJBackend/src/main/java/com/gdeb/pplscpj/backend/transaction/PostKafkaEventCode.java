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

public class PostKafkaEventCode extends Transaction {

	private byte[] content;
	private String output;

	private final String KAFKA_CODE_QUERY = "SELECT A FROM KafkaCode A where a.eventCode = :arg1";

	public PostKafkaEventCode(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {

		System.out.println("Executing Kafka Event Code POST");
		
		SimpleResponse simpleResponse = null;

		KafkaMessageRequestJson json = null;

		String responseMessage = "";

		String eventCode = "";

		try {
			json = gson.fromJson(toJson(content), KafkaMessageRequestJson.class);

			eventCode = json.getEvent_code();

			if (eventCode != null & !eventCode.isEmpty()) {
				Query query = em.createQuery(KAFKA_CODE_QUERY);
				query.setParameter("arg1", eventCode);

				// Returns a list but should always contain one record at most because the event
				// code is unique id.
				List<KafkaCode> kafkaRecords = query.getResultList();

				System.out.println(kafkaRecords);

				if (kafkaRecords.size() > 0) {
					KafkaCode record = kafkaRecords.get(0);
//					 System.out.println(record);

					String url = record.getUrl();
					
					String evCode = record.getEventCode();
					String eventDetails = record.getEventDetails();
					String evenCategory = record.getId().getProcessType();

					KafkaMessageRequestJson req = new KafkaMessageRequestJson();
					req.setId("");
					req.setBadge(json.getBadge());
					req.setXref(json.getXref());
					req.setSequence(json.getSequence());
					req.setEvent_category(evenCategory);
					req.setEvent_details(eventDetails);
					req.setEvent_code(json.getEvent_code());
					req.setForeman_code(json.getForeman_code());
					req.setDepartment(json.getDepartment());
					req.setSupervisor_badge(json.getSupervisor_badge());
					req.setLead_trade(json.getLead_trade());
					req.setShip(json.getShip());
					req.setWork_order(json.getWork_order());
					req.setItem_designator_type(json.getItem_designator_type());
					req.setItem_designator(json.getItem_designator());
					req.setCreator("");
					req.setCreated("");
					
					HttpResponse response = KafkaUtilities.createKafkaMessage(em, req, url);

					int responseCode = response.getResponseCode();

					responseMessage = "Kafka Service returned a " + Integer.toString(responseCode) + " response code";
					
					simpleResponse = createResponse(responseMessage);

				} else {
					responseMessage = "Unable to map event code provided: " + eventCode;
					simpleResponse = new SimpleResponse(false, responseMessage);
				}
			}

		} catch (Throwable e) {
		}
		if (json == null) {
			throw new BadRequestException("Form provided was improperly formatted.");
		}

//		SimpleResponse response = createResponse(responseMessage);
		if(simpleResponse!=null) {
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
