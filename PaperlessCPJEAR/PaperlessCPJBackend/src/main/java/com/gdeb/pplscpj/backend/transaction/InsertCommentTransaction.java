package com.gdeb.pplscpj.backend.transaction;

import java.util.Date;
import java.sql.Timestamp;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.ws.rs.BadRequestException;
import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Comment;
import com.google.gson.JsonElement;

public class InsertCommentTransaction extends Transaction {

	private byte[] body;
	private String output;

	public InsertCommentTransaction(EntityManager em, SessionContext sc, byte[] body) {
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
			Comment record = Chason.convert(em, Comment.class, json);
			
			System.out.println("BEFORE:" + record.toString());
			
			record.getId().setDateTime(new Timestamp(new Date().getTime()));
			
			System.out.println("AFTER:"+record.toString());


			em.persist(record);
			em.flush();
			em.getEntityManagerFactory().getCache().evictAll();
//			log.info("Inserted this record: " + record);

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}

//    private void validateRecord(RoutingsDB record) {
//    	RoutingsDB existingRecord = em.find(RoutingsDB.class, record.getRouting_type());
//	if (existingRecord == null) {
//	    throw new BadRequestException("The record you are trying to modify does not exist.");
//	}
//    }

	@Override
	public String getOutput() {
		return output;
	}

}
