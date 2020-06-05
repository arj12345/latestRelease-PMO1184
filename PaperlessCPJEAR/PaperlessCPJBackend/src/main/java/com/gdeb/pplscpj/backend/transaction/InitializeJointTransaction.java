package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.RoutingsDB;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.RoutingsSummaryPK;
import com.gdeb.pplscpj.db.model.StateTransition;
import com.google.gson.JsonElement;

public class InitializeJointTransaction extends Transaction {

	private String xref;
	private String sequence;
	private String processType;
	private String output;
	private byte[] body;

	private final String ROUTINGS_QUERY = "SELECT A FROM RoutingsDB A where a.process_type = :arg1";
	private final String STATE_TRANSITION_QUERY = "SELECT A FROM StateTransition A";

	public InitializeJointTransaction(EntityManager em, SessionContext sc, String xref, String sequence,
			String processType, byte[] body) {
		super(em, sc);
		this.xref = xref;
		this.sequence = sequence;
		this.processType = processType;
		this.body = body;
	}

	@Override
	public void execute() {

		JsonElement json = null;
		
		try {
			Query stQuery = em.createQuery(STATE_TRANSITION_QUERY);
			
			List<StateTransition> stateTransitions = stQuery.getResultList();
			
			for(StateTransition st: stateTransitions) {
				System.out.println("CONDITION:"+ st.getNewState());
			}
			
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);

			// Covert JSON object to JPA for Overall Data Record
			OverallData odRecord = Chason.convert(em, OverallData.class, json);

			//Validate and correct any potential issues with the record before em persist
			this.validateRecord(odRecord);
			
			em.persist(odRecord);
			
			// Query the Routing Table to get all available routings that are required to be
			// created for this
			// Joint during initialization.
			Query query = em.createQuery(ROUTINGS_QUERY);

			query.setParameter("arg1", this.processType); // We only want to get the routings for this type of joint.
															// e.g.
															// P2 only

			List<RoutingsDB> routingTypes = query.getResultList();

			for (RoutingsDB routingType : routingTypes) {

				RoutingsSummaryPK recordPK = new RoutingsSummaryPK();

				RoutingsSummary record = new RoutingsSummary();

				BigDecimal displayOrder = new BigDecimal(routingType.getSequence());

				// Set the PK data for this record
				recordPK.setXrefId(this.xref);
				recordPK.setXrefSeq(this.sequence);
				recordPK.setProcessType(this.processType);
				recordPK.setRoutingType(routingType.getRouting_type()); // Very important part that sets all the
																		// available
																		// routing types for this type of joint
				record.setId(recordPK);

				// Set additional data for routing summary record, can be updated through update
				// service
				record.setStatus("O");
				record.setCurrentRouting("N");
				record.setDisplayOrder(displayOrder);
				record.setDetails(routingType.getDisplay_name());
				record.setCreationDate(new Timestamp(new Date().getTime()));
				record.setHullNumber(new BigDecimal(123));
				record.setActivated("Y");

				em.persist(record);
			}



			em.flush();

			// To remove all instances of a particular entity class, including subclasses,
			// completely clear the cache.
			em.getEntityManagerFactory().getCache().evictAll();
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			System.out.println("Output:" + output);
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}
	
	private void validateRecord(OverallData record) {

		//Set the XREF to be the input paramerter from service
		record.setXrefId(this.xref);
		record.setXrefSeq(this.sequence);
		record.setProcessType(this.processType);
		
		//Comments table has a timestamp field that always needs to be set to now time right before persisting to DB.  
		//Handle this  within the java webservice.  
		record.setLastModified(new Timestamp(new Date().getTime()));
		

//		//Check if an existing comment record already exists in the DB.  
//		//Do some validation if necessary.  Timestamp is unique and part of PK so this currently will never return true.
//		Comment existingRecord = em.find(Comment.class, record.getId());
//
//		if (existingRecord != null) {
//
//			System.out.println("This comment already exists in the Database.");
//			System.out.println(existingRecord.toString());
//		} else {
//			System.out.println("This comment PK does not currenly exist in the DB.");
////			throw new BadRequestException("This comment PK does not currenly exist in the DB.");
//		}
	}

	@Override
	public String getOutput() {
		return output;
	}

}
