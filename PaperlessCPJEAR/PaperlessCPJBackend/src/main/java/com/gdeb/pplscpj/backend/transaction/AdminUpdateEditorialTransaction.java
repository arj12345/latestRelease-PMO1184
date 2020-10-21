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
import com.gdeb.pplscpj.backend.json.AdminUpdateEditorialRequestJson;
import com.gdeb.pplscpj.backend.json.FillerOqeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.google.gson.JsonElement;

public class AdminUpdateEditorialTransaction extends Transaction{

	private byte[] content;
	private String output;

	public AdminUpdateEditorialTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {

		AdminUpdateEditorialRequestJson json = null;
		
		boolean foundFirstKick = false;
		
		String nextRouting = "";
		
		try {
		   json = gson.fromJson(toJson(content), AdminUpdateEditorialRequestJson.class);
		} catch (Throwable e){
		}
		if(json == null){
			throw new BadRequestException("Form provided was improperly formatted.");
		}
		
		List<SignWithOqesRequestJson> signWithOqesAndFillersList = json.getSignaturesWithOqesAndFillers();
		
		String xref = "";
		
		if(signWithOqesAndFillersList !=null) {
			if(signWithOqesAndFillersList.get(0) != null) {
				if(signWithOqesAndFillersList.get(0).getRoutingSignatureRecord() !=null) {
					xref = signWithOqesAndFillersList.get(0).getRoutingSignatureRecord().getXrefId();
				}
			}
		}
		
		
		for(SignWithOqesRequestJson signWithOqesAndFillers : signWithOqesAndFillersList) {
			
			boolean isFirstKick = false;
			
			String processType = signWithOqesAndFillers.getProcessType();
			String jointNumber = signWithOqesAndFillers.getJointNumber();
			String hull = signWithOqesAndFillers.getHull();
			String condition = signWithOqesAndFillers.getCondition();
			long signatureId = signWithOqesAndFillers.getOriginalSignatureId();
			RoutingSignatureJson routingSignature = signWithOqesAndFillers.getRoutingSignatureRecord();
			List<SignatureOqeJson> oqeList = signWithOqesAndFillers.getRoutingOqeList();
			List<FillerOqeJson> fillerList = signWithOqesAndFillers.getFillerOqeList();
			String signType = routingSignature.getSignType();
			String routingType = routingSignature.getRoutingType();
			String userName = routingSignature.getUsername();
			String badge = routingSignature.getBadge();
			
			if(signType != null && signType.equals("K") && foundFirstKick == false) {
				nextRouting = routingSignature.getRoutingType();
				foundFirstKick = true;
				isFirstKick = true;
			}
			
			//Clear any previous Kick that were pending.  For each routing we only want to mark the latest Kick Sign as Pending.
			clearRoutingPendingFlag(xref, routingType, signatureId);

			
			JsonElement routingSignatureElement = Chason.convert(routingSignature);
			RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);
			
			Timestamp dateTime = new Timestamp(new Date().getTime());
			
			routingSignatureJpa.setPending("P");
			
			routingSignatureJpa.setDateTime(dateTime);
			// Setting the id to 0 since null is not allowed to be inserted. However, the table will take care of the autogeneration of a new Id.
			routingSignatureJpa.setId(0);
			
			// Set the change number to be the same as the original signature so that they are grouped together
			BigDecimal changeNumber = getChangeNumberFromOriginalSignature(signatureId);
			
			routingSignatureJpa.setChangeNumber(changeNumber);
			
			routingSignatureJpa.setAdminSignType("Editorial");
			
			setKickedFlagOnOriginalSignature(signType, signatureId, dateTime);
			
			em.persist(routingSignatureJpa);
			
			long newSignatureId = getIdForOqe(routingSignatureJpa.getXrefId(), routingSignatureJpa.getUsername());
			
			for(SignatureOqeJson oqe : oqeList) {
				JsonElement signatureOqeElement = Chason.convert(oqe);
				SignatureOqe signatureOqeJpa = Chason.convert(em, SignatureOqe.class, signatureOqeElement);

				signatureOqeJpa.getId().setSignatureId(newSignatureId);
				em.persist(signatureOqeJpa);
			}
			
			if(fillerList != null && fillerList.size()>0) {
				for(FillerOqeJson filler : fillerList) {
					JsonElement fillerOqeElement = Chason.convert(filler);
					FillerOqe fillerOqeJpa = Chason.convert(em, FillerOqe.class, fillerOqeElement);

					fillerOqeJpa.getId().setSignatureId(newSignatureId);
					em.persist(fillerOqeJpa);
				}
			}
			
			if(isFirstKick) {
				insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType, routingType, jointNumber, hull, nextRouting, routingSignatureJpa.getDateTime());
			
				if(signType != null && signType.equals("K")) {
					updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType, routingType, nextRouting, routingSignatureJpa.getSignType());
				}
			}
			else {
				updateStatusRoutingsSummary(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType, routingType, nextRouting, routingSignatureJpa.getSignType());
			}
			
		}
		
		
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
		
		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);
	}

	private void clearOldPendings(String xref) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.xrefId = :arg1");
		
		queryId.setParameter("arg1", xref);
		
		List<RoutingSignature> signatureList = queryId.getResultList();
		
		for(RoutingSignature sig : signatureList) {
			if(sig.getPending() !=null && sig.getPending()!="") {
				sig.setPending(null);
				em.merge(sig);
			}
		}
		
		
	}
	
	private void clearRoutingPendingFlag(String xref, String routingType, long signatureId) {
		Query queryId = em
				.createQuery("select a from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.id = :arg3");

		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", routingType);
		queryId.setParameter("arg3", signatureId);

		List<RoutingSignature> signatureList = queryId.getResultList();

		System.out.println("Clear Pending Flag on " + xref + " Routing Type " + routingType + " Sign ID " + signatureId);

		for (RoutingSignature sig : signatureList) {
//			System.out.println("Clear Pending Flag on " + sig.getCorrectiveSignerId() + " Routing Type " + sig.getRoutingType());
			if (sig.getPending() != null && sig.getPending() != "") {
				sig.setPending(null);
				em.merge(sig);
			}
		}

	}
	
	private void setKickedFlagOnOriginalSignature(String signType, long signatureId, Timestamp dateTime) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.id = :arg1");
		
		queryId.setParameter("arg1", signatureId);
		
		List<RoutingSignature> signatureList = queryId.getResultList();
		
		RoutingSignature signature = signatureList.get(0);
		
		signature.setKicked(signType);
		signature.setModifiedTime(dateTime);
		signature.setAdminSignType("Editorial");
		
		em.merge(signature);
	}
	
	private BigDecimal getChangeNumberFromOriginalSignature(long signatureId) {
		Query queryId = em.createQuery("select a.changeNumber from RoutingSignature a where a.id = :arg1");
		
		queryId.setParameter("arg1", signatureId);
		
		List requiredRoutings = queryId.getResultList();
		
		BigDecimal changeNumber = (BigDecimal) requiredRoutings.get(0);
		
		return changeNumber;
	}
	
	private long getIdForOqe(String xref, String user) {
		Query queryId = em.createQuery("select max(a.id) from RoutingSignature a where a.xrefId = :arg1 and a.username = :arg2");
		
		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", user);
		
		List requiredRoutings = queryId.getResultList();
		
		long id = (long) requiredRoutings.get(0);
		
		return id;
	}
	
	private void insertOrUpdateOverallDataTable(String xref, String sequence, String username, String processType, String routingType, String jointNumber, String hull, String nextRouting, Timestamp dateTime) {
		Query queryForXref = em.createQuery("select a from OverallData a where a.xrefId = :arg1");
		
		queryForXref.setParameter("arg1", xref);
		
		List<OverallData> overallDataList = queryForXref.getResultList();
		
		OverallData overallDataJpa = new OverallData();
		
		overallDataJpa.setXrefId(xref);
		overallDataJpa.setXrefSeq(sequence);
		overallDataJpa.setHull(hull);
		overallDataJpa.setJointNo(jointNumber);
		overallDataJpa.setLastModified(dateTime);
		overallDataJpa.setLastModifiedUser(username);
		overallDataJpa.setProcessType(processType);
		
		
		overallDataJpa.setStatus("O");
		overallDataJpa.setCurrentRouting(nextRouting);
		
		// if the xref already exists in the table, we need to update the record
		if(overallDataList.size()>0) {
			em.merge(overallDataJpa);
		}
		// if the xref does not yet exist, we need to insert it into the table
		else {
			em.persist(overallDataJpa);
		}
	}
	
	private void updateRoutingsSummaryTable(String xref, String sequence, String processType, String routingType, String nextRoutingType, String signType) {
		
		// GET all of the routing summary records and set current routing to N
		Query queryForAllRoutings = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3");

		queryForAllRoutings.setParameter("arg1", xref);
		queryForAllRoutings.setParameter("arg2", sequence);
		queryForAllRoutings.setParameter("arg3", processType);
		
		List<RoutingsSummary> allRoutingsList = queryForAllRoutings.getResultList();
		
		for(RoutingsSummary routing : allRoutingsList) {
			if(routing.getCurrentRouting()!=null && !routing.getCurrentRouting().equals("N")) {
				routing.setCurrentRouting("N");
				em.merge(routing);
			}
		}
		
		
		
		// Then GET the specific record for the first kicked routing and set the current routing to Y
		Query queryForRouting = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

		queryForRouting.setParameter("arg1", xref);
		queryForRouting.setParameter("arg2", sequence);
		queryForRouting.setParameter("arg3", processType);
		queryForRouting.setParameter("arg4", routingType);
		
		List<RoutingsSummary> currentRoutingList = queryForRouting.getResultList();
		
		RoutingsSummary currentRouting;
		
		if(currentRoutingList!=null) {
			currentRouting = currentRoutingList.get(0);
		}
		else {
			throw new BadRequestException("Unable to find record for xref in routing summary table"); 
		}
		
		currentRouting.setStatus("O");

		currentRouting.setCurrentRouting("Y");
		
		em.merge(currentRouting);
		

	}
	
	private void updateStatusRoutingsSummary(String xref, String sequence, String processType, String routingType, String nextRoutingType, String signType) {
		
		// Then GET the specific record for this routing and set status to S 
		// THIS IS FOR A SPECIAL CASE WHERE MORE THAN ONE ADMIN UPDATE WAS DONE, we do not want to leave an O routing from the last admin update as O.
		Query queryForRouting = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

		queryForRouting.setParameter("arg1", xref);
		queryForRouting.setParameter("arg2", sequence);
		queryForRouting.setParameter("arg3", processType);
		queryForRouting.setParameter("arg4", routingType);
		
		List<RoutingsSummary> currentRoutingList = queryForRouting.getResultList();
		
		RoutingsSummary currentRouting;
		
		if(currentRoutingList!=null) {
			currentRouting = currentRoutingList.get(0);
		}
		else {
			throw new BadRequestException("Unable to find record for xref in routing summary table"); 
		}
		
		currentRouting.setStatus("S");
		
		em.merge(currentRouting);
		
	}
	
	private SimpleResponse createResponse(String results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}
	
	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
	}
	
	@Override
	public String getOutput() {
		return output;
	}
}
