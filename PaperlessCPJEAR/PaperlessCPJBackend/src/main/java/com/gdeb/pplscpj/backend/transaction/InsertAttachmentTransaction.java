package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.rest.client.exception.BadRequestException;
import com.google.gson.JsonElement;

public class InsertAttachmentTransaction extends Transaction{

    private byte[] body;
    private String output;

    public InsertAttachmentTransaction(EntityManager em, SessionContext sc, byte[] body) {
	super(em, sc);
	this.body = body;
    }

    @Override
	public void execute() {
    	
    	Attachment record = null;
    	
		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			record = Chason.convert(em, Attachment.class, json);
			
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}
			
			record.setCreatedTime(new Timestamp(new Date().getTime()));
		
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
