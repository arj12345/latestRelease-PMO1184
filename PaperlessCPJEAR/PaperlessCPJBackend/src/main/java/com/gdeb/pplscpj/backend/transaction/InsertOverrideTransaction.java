package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Overrides;
import com.gdeb.pplscpj.db.model.OverridesPK;
import com.gdeb.pplscpj.util.OverrideExistsException;
import com.google.gson.JsonElement;

public class InsertOverrideTransaction extends Transaction{

    private byte[] body;
    private String output;

    public InsertOverrideTransaction(EntityManager em, SessionContext sc, byte[] body) {
	super(em, sc);
	this.body = body;
    }

    @Override
	public void execute() {

    	String xrefId = "";
    	String xrefSeq = "";
    	String processType = "";
    	String routingType = "";
    	String badge = "";
    	
    	Overrides record = null;
    	
		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			record = Chason.convert(em, Overrides.class, json);
			
			xrefId = record.getId().getXrefId();
			xrefSeq = record.getId().getXrefSeq();
			processType = record.getId().getProcessType();
			routingType = record.getId().getRoutingType();
			badge = record.getId().getBadge();
			
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

			
			Query query = em.createQuery("Select a from Overrides a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4 and a.id.badge = :arg5");
				
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			query.setParameter("arg3", processType);
			query.setParameter("arg4", routingType);
			query.setParameter("arg5", badge);
			
			List<Overrides> resultList = query.getResultList();
			
			for(Overrides overRide : resultList) {
				if(overRide.getActive() !=null && overRide.getActive().equals("Y")) {
					//throw error that there is already an active override for this PK
					throw new OverrideExistsException("The override you are trying to add already exists and is active for this xref, seq, and routing");
				}
			}
			
			record.setEnabledTime(new Timestamp(new Date().getTime()));
			
			em.persist(record);
			em.flush();
			em.getEntityManagerFactory().getCache().evictAll();

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());
		

	}

    @Override
    public String getOutput() {
	return output;
    }
	
}
