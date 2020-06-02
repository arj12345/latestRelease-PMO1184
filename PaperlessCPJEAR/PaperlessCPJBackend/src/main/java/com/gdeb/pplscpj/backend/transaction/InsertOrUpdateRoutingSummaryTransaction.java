package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.google.gson.JsonElement;

public class InsertOrUpdateRoutingSummaryTransaction extends Transaction {

	private String xref;
	private String sequence;
	private byte[] body;
	private String output;

	public InsertOrUpdateRoutingSummaryTransaction(EntityManager em, SessionContext sc, String xref, String sequence,
			byte[] body) {
		super(em, sc);
		this.body = body;
		this.xref = xref;
		this.sequence = sequence;

		System.out.println("Service Parameters passed in - XREF:" + this.xref + " SEQUENCE:" + this.sequence);
		System.out.println("BODY:" + body);
	}

	@Override
	public void execute() {

		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);

			// Covert JSON object to JPA
			RoutingsSummary record = Chason.convert(em, RoutingsSummary.class, json);

			// Validate and correct any potential issues with the record before em persist
			RoutingsSummary existingRecord = this.validateRecord(record);

			if (existingRecord != null) {
				em.merge(record);
			} else {
				em.persist(record);
			}

			em.flush();

			// To remove all instances of a particular entity class, including subclasses,
			// completely clear the cache.
			em.getEntityManagerFactory().getCache().evictAll();

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());

			System.out.println("Output:" + output);
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			System.out.println("Output:" + output);
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}

	private RoutingsSummary validateRecord(RoutingsSummary record) {

		// Set the record xref and sequence from parameters passed in.
		record.getId().setXrefId(this.xref);
		record.getId().setXrefSeq(this.sequence);

		// Comments table has a timestamp field that always needs to be set to now time
		// right before persisting to DB.
		// Handle this within the java webservice.
		record.setCreationDate(new Timestamp(new Date().getTime()));

		// Check if an existing comment record already exists in the DB.
		// Do some validation if necessary. Timestamp is unique and part of PK so this
		// currently will never return true.
		RoutingsSummary existingRecord = em.find(RoutingsSummary.class, record.getId());

		if (existingRecord != null) {

			System.out.println("This Routing Summary record already exists in the Database. Proceed to merge");
			System.out.println(existingRecord.toString());
		} else {
			System.out.println("This Routing Summary record does not exist in the DB.  Proceed to persist");
//			throw new BadRequestException("This comment PK does not currenly exist in the DB.");
		}

		return existingRecord;
	}

	@Override
	public String getOutput() {
		return output;
	}

}
