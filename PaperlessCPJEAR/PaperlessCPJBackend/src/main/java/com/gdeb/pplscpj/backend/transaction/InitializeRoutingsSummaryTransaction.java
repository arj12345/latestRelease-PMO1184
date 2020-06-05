package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.pplscpj.db.model.RoutingsDB;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.RoutingsSummaryPK;

public class InitializeRoutingsSummaryTransaction extends Transaction {

	private String xref;
	private String sequence;
	private String processType;
	private String output;

	private final String ROUTINGS_QUERY = "SELECT A FROM RoutingsDB A";

	public InitializeRoutingsSummaryTransaction(EntityManager em, SessionContext sc, String xref, String sequence, String processType) {
		super(em, sc);
		this.xref = xref;
		this.sequence = sequence;
		this.processType = processType;
	}

	@Override
	public void execute() {

		//Query the Routing Table to get all available routings that are required to be created for this 
		// Joint during initialization.
		Query query = em.createQuery(ROUTINGS_QUERY);
		
		List<RoutingsDB> routingTypes = query.getResultList();

		for (RoutingsDB routingType : routingTypes) {

			RoutingsSummaryPK recordPK = new RoutingsSummaryPK();

			RoutingsSummary record = new RoutingsSummary();

			BigDecimal displayOrder = new BigDecimal(routingType.getSequence());

			//Set the PK data for this record
			recordPK.setXrefId(this.xref);
			recordPK.setXrefSeq(this.sequence);
			recordPK.setProcessType(this.processType);
			recordPK.setRoutingType(routingType.getRouting_type());
			record.setId(recordPK);
			
			//Set additional data for routing summary record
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

	}

	@Override
	public String getOutput() {
		return output;
	}

}
