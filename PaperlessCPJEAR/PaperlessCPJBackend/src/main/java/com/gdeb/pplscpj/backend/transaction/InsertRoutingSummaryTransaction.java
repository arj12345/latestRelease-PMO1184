package com.gdeb.pplscpj.backend.transaction;

import java.util.Date;
import java.sql.Timestamp;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.ws.rs.BadRequestException;
import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Comment;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.google.gson.JsonElement;

public class InsertRoutingSummaryTransaction extends Transaction {

	private String xref;
	private byte[] body;
	private String output;

	public InsertRoutingSummaryTransaction(EntityManager em, SessionContext sc, String xref, byte[] body) {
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
			RoutingsSummary record = Chason.convert(em, RoutingsSummary.class, json);
			
			//Validate and correct any potential issues with the record before em persist
			RoutingsSummary existingRecord = this.validateRecord(record);
			if(existingRecord != null) {
				
				em.remove(existingRecord);
//				em.merge(record);
			}
			else {
				em.persist(record);

			}
			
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

	private RoutingsSummary validateRecord(RoutingsSummary record) {
		
		boolean recordAlreadyExists = false;

		System.out.println("XREF Input from servic=:" + this.xref);
		
		//Comments table has a timestamp field that always needs to be set to now time right before persisting to DB.  
		//Handle this  within the java webservice.  
		record.setCreationDate(new Timestamp(new Date().getTime()));
		
		System.out.println("RoutingsSummary Record before persist:" + record.toString());

		//Check if an existing comment record already exists in the DB.  
		//Do some validation if necessary.  Timestamp is unique and part of PK so this currently will never return true.
		RoutingsSummary existingRecord = em.find(RoutingsSummary.class, record.getId());

		if (existingRecord != null) {
			
			recordAlreadyExists = true;

			System.out.println("This Routing Summary Record already exists in the Database. Proceed to merge");
			
			System.out.println(existingRecord.toString());
		} else {
			System.out.println("This Routing Summary PK does not currenly exist in the DB.  Proceed to persist");
//			throw new BadRequestException("This comment PK does not currenly exist in the DB.");
		}
		
		System.out.println(existingRecord);
		
		return existingRecord;
	}

	@Override
	public String getOutput() {
		return output;
	}

}
