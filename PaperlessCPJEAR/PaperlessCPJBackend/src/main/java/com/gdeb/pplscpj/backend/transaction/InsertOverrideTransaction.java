package com.gdeb.pplscpj.backend.transaction;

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

//    private static final Logger log = Logger.getLogger(InsertRoutingTransaction.class);

    public InsertOverrideTransaction(EntityManager em, SessionContext sc, byte[] body) {
	super(em, sc);
	this.body = body;
    }

    @Override
	public void execute() {

		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			Overrides record = Chason.convert(em, Overrides.class, json);
			
//			String xref = record.getId().getXrefId();
//			String xrefSeq = record.getId().getXrefSeq();
//			String processType = record.getId().getProcessType();
//			String routingType = record.getId().getRoutingType();
//			String badge = record.getId().getBadge();
			
			OverridesPK pk = record.getId();
			
			Query query = em.createQuery("Select a from Overrides a where a.id = :arg1");
				
			query.setParameter("arg1", pk);
			
			List<Overrides> resultList = query.getResultList();
			
			for(Overrides overRide : resultList) {
				if(overRide.getActive() !=null && overRide.getActive().equals("Y")) {
					//throw error that there is already an active override for this PK
					throw new OverrideExistsException("The override you are trying to add already exists and is active for this xref, seq, and routing");
				}
			}
			
			em.persist(record);
			em.flush();
			em.getEntityManagerFactory().getCache().evictAll();

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}

    @Override
    public String getOutput() {
	return output;
    }
	
}
