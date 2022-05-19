package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.LockModeType;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Overrides;
import com.gdeb.pplscpj.db.model.OverridesPK;
import com.gdeb.pplscpj.util.OverrideExistsException;
import com.gdeb.rest.client.exception.BadRequestException;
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
    	String validationType = "";
    	
    	Overrides record = null;
    	
		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			record = Chason.convert(em, Overrides.class, json);
			
			OverridesPK pk = record.getId();
			
			xrefId = pk.getXrefId();
			xrefSeq = pk.getXrefSeq();
			processType = pk.getProcessType();
			routingType = pk.getRoutingType();
			badge = pk.getBadge();
			validationType = pk.getValidationType();
			
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

			
			Query query = em.createQuery("Select a from Overrides a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4 and a.id.badge = :arg5 and a.id.validationType = :arg6 order by a.id.counter desc");
			query.setLockMode(LockModeType.PESSIMISTIC_WRITE); // This is JPQL's way of doing a SELECT FOR UPDATE statement
			
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			query.setParameter("arg3", processType);
			query.setParameter("arg4", routingType);
			query.setParameter("arg5", badge);
			query.setParameter("arg6", validationType);
			
			List<Overrides> resultList = query.getResultList();
			
			for(Overrides override : resultList) {
				if(override.getActive() !=null && override.getActive().equals("Y")) {
					//throw error that there is already an active override for this PK
					throw new OverrideExistsException("The override you are trying to add already exists and is active for this xref, seq, and routing");
				}
			}
			long counter = 1;
			
			if(resultList.size() > 0) {
				counter = resultList.get(0).getId().getCounter();
				counter++;
			}
			
//			Query counterQuery = em.createQuery("Select a.id.counter from Overrides a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4 and a.id.badge = :arg5 and a.id.validationType = :arg6 DESC");
//			counterQuery.setLockMode(LockModeType.PESSIMISTIC_WRITE); // This is JPQL's way of doing a SELECT FOR UPDATE statement
//			
//			counterQuery.setParameter("arg1", xrefId);
//			counterQuery.setParameter("arg2", xrefSeq);
//			counterQuery.setParameter("arg3", processType);
//			counterQuery.setParameter("arg4", routingType);
//			counterQuery.setParameter("arg5", badge);
//			counterQuery.setParameter("arg6", validationType);
			
			
			
			//List<Long> maxCounter = counterQuery.getResultList();

//			if(maxCounter.size() > 0) {
//				counter = maxCounter.get(0);
//				counter++;
//			}
			
			record.getId().setCounter(counter);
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
