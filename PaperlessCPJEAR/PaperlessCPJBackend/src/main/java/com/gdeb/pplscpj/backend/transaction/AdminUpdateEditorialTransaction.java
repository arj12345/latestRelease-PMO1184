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
import com.gdeb.pplscpj.db.model.RoutingSignature;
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
			
			String processType = signWithOqesAndFillers.getProcessType();
			String jointNumber = signWithOqesAndFillers.getJointNumber();
			String hull = signWithOqesAndFillers.getHull();
			String condition = signWithOqesAndFillers.getCondition();
			long signatureId = signWithOqesAndFillers.getOriginalSignatureId();
			RoutingSignatureJson routingSignature = signWithOqesAndFillers.getRoutingSignatureRecord();
			List<SignatureOqeJson> oqeList = signWithOqesAndFillers.getRoutingOqeList();
			List<FillerOqeJson> fillerList = signWithOqesAndFillers.getFillerOqeList();
			String signType = routingSignature.getSignType();
			
			if(signType != null && signType.equals("K") && foundFirstKick == false) {
				nextRouting = routingSignature.getRoutingType();
				foundFirstKick = true;
			}
			
			JsonElement routingSignatureElement = Chason.convert(routingSignature);
			RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);
			
			routingSignatureJpa.setPending("P");
			
			routingSignatureJpa.setDateTime(new Timestamp(new Date().getTime()));
			// Setting the id to 0 since null is not allowed to be inserted. However, the table will take care of the autogeneration of a new Id.
			routingSignatureJpa.setId(0);
			
			// Set the change number to be the same as the original signature so that they are grouped together
			BigDecimal changeNumber = getChangeNumberFromOriginalSignature(signatureId);
			
			routingSignatureJpa.setChangeNumber(changeNumber);
			
			setKickedFlagOnOriginalSignature(signType, signatureId);
			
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
		}
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
		
		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);
	}

	
	private void setKickedFlagOnOriginalSignature(String signType, long signatureId) {
		Query queryId = em.createQuery("select a from RoutingSignature a where a.id = :arg1");
		
		queryId.setParameter("arg1", signatureId);
		
		List signatureList = queryId.getResultList();
		
		RoutingSignature signature = (RoutingSignature) signatureList.get(0);
		
		signature.setKicked(signType);
		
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
