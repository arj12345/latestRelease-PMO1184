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

	private String xref;
	private byte[] body;
	private String output;

	public InsertCommentTransaction(EntityManager em, SessionContext sc, String xref, byte[] body) {
		super(em, sc);
		this.body = body;
		this.xref = xref;
	}

	@Override
	public void execute() {

		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);

			// Covert JSON object to JPA
			Comment record = Chason.convert(em, Comment.class, json);
			
			//Validate and correct any potential issues with the record before em persist
			this.validateRecord(record);
			
			em.persist(record);
			em.flush();
			
			//To remove all instances of a particular entity class, including subclasses, completely clear the cache.
			em.getEntityManagerFactory().getCache().evictAll();

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());
			
			System.out.println("Output:"+ output);
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			System.out.println("Output:"+ output);
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}

	private void validateRecord(Comment record) {

		System.out.println("XREF Input from servic=:" + this.xref);
		
		//Set the XREF to be the input paramerter from service
		record.getId().setXrefId(this.xref);
		
		//Comments table has a timestamp field that always needs to be set to now time right before persisting to DB.  
		//Handle this  within the java webservice.  
		record.getId().setCreatedTime(new Timestamp(new Date().getTime()));
		
		System.out.println("Comment Record before persist:" + record.toString());

		//Check if an existing comment record already exists in the DB.  
		//Do some validation if necessary.  Timestamp is unique and part of PK so this currently will never return true.
		Comment existingRecord = em.find(Comment.class, record.getId());

		if (existingRecord != null) {

			System.out.println("This comment already exists in the Database.");
			System.out.println(existingRecord.toString());
		} else {
			System.out.println("This comment PK does not currenly exist in the DB.");
//			throw new BadRequestException("This comment PK does not currenly exist in the DB.");
		}
	}

	@Override
	public String getOutput() {
		return output;
	}

}
