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
			
			setKickedFlagOnOriginalSignature(signType, signatureId, dateTime, userName, badge);
			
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
			}
			
			if(signType != null && signType.equals("K")) {
				updateRoutingsSummaryTable(isFirstKick, routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType, routingType, nextRouting, routingSignatureJpa.getSignType());
			}
		}
		
		
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
		
		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);
	}

	
	private void setKickedFlagOnOriginalSignature(String signType, long signatureId, Timestamp dateTime, String userName, String badge) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.id = :arg1");
		
		queryId.setParameter("arg1", signatureId);
		
		List signatureList = queryId.getResultList();
		
		RoutingSignature signature = (RoutingSignature) signatureList.get(0);
		
		signature.setKicked(signType);
		signature.setModifiedTime(dateTime);
		signature.setAdminSignType("Editorial");
		signature.setCorrectiveSignerId(userName);
		signature.setCorrectiveSignerBadge(badge);
		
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
	
	private void updateRoutingsSummaryTable(boolean isFirstKick, String xref, String sequence, String processType, String routingType, String nextRoutingType, String signType) {
		
		// GET the current records from the table so we can set all of the appropriate values.. Tried skipping this step
		// with JPA it seems you cannot update a record if certain columns are set to null
		
		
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
		
		if(isFirstKick==true) {
//			Query queryForCurrentRouting = em.createQuery("select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.currentRouting = 'Y'");
//			
//			queryForCurrentRouting.setParameter("arg1", xref);
//			queryForCurrentRouting.setParameter("arg2", sequence);
//			queryForCurrentRouting.setParameter("arg3", processType);
//			
//			List<RoutingsSummary> oldCurrentRoutingList = queryForCurrentRouting.getResultList();
//			
//			RoutingsSummary oldCurrentRouting;
//			
//			if(oldCurrentRoutingList!=null) {
//				oldCurrentRouting = oldCurrentRoutingList.get(0);
//				oldCurrentRouting.setCurrentRouting("N");
//				
//				em.merge(oldCurrentRouting);
//			}
//			
			currentRouting.setCurrentRouting("Y");
			
		}
		else {
			currentRouting.setCurrentRouting("N");
		}
		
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
