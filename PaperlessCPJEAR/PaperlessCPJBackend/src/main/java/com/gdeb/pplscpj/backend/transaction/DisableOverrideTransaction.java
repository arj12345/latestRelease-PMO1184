package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.DisableOverrideRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Overrides;
import com.google.gson.JsonElement;

public class DisableOverrideTransaction extends Transaction{

	private final String OVERRIDES_QUERY = "Select a from Overrides a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4 and a.id.badge = :arg5 and a.id.validationType = :arg6";
	private String output;
	private byte[] body;
		
	public DisableOverrideTransaction(EntityManager em, SessionContext sc, byte[] body) {
		super(em, sc);
		this.body = body;
	}

	@Override
	public void execute() {
		
		
//		List<Routing> resultList = query.getResultList();
//		List<RoutingJson> converted = convert(resultList);
//		SimpleResponse response = createResponse(converted);
//		setOutput(response);
		String xrefId = "";
    	String xrefSeq = "";
    	String processType = "";
    	String routingType = "";
    	String badge = "";
    	String validationType = "";
    	String disabledBadge = "";
    	String disabledUsername = "";
		
		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			DisableOverrideRequestJson record = Chason.convert(em, DisableOverrideRequestJson.class, json);
			
			xrefId = record.getXrefId();
			xrefSeq = record.getXrefSeq();
			processType = record.getProcessType();
			routingType = record.getRoutingType();
			badge = record.getBadge();
			validationType = record.getValidationType();
			disabledBadge = record.getDisabledBadge();
			disabledUsername = record.getDisabledUsername();
		} 
			
			catch (Throwable e) {
				output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
				throw new BadRequestException("Form submitted was improperly formatted.");
			}
		
			
			Query query = em.createQuery(OVERRIDES_QUERY);
			
				
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			query.setParameter("arg3", processType);
			query.setParameter("arg4", routingType);
			query.setParameter("arg5", badge);
			query.setParameter("arg6", validationType);
			
			List<Overrides> resultList = query.getResultList();

			Overrides existingRecord = null;

			Overrides overridesJpa = new Overrides();

			// if the xref already exists in the table, we need to update the record
			if (resultList.size() > 0) {
				
				for(Overrides result : resultList) {
					if(result.getActive() != null && result.getActive().equals("Y")) {
						result.setActive("N");
						result.setDisabledBadge(disabledBadge);
						result.setDisabledUsername(disabledUsername);
						result.setDisabledTime(new Timestamp(new Date().getTime()));
						em.merge(result);
						//existingRecord = result;
					}
				}

//				if (existingRecord != null) {
//					existingRecord.setActive("N");
//				}

				
				
				//em.merge(existingRecord);
			}

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());
		
		
	}

	@Override
	public String getOutput() {
		return output;
	}

}
