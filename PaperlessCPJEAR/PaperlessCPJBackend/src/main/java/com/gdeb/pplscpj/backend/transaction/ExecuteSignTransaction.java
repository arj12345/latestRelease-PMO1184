package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.gdeb.pplscpj.db.model.SignatureOqePK;
import com.google.gson.JsonElement;

public class ExecuteSignTransaction extends Transaction{

	private byte[] content;
	private String output;

	public ExecuteSignTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em,sc);
		this.content = content;
	}

	@Override
	public void execute() {
		
		SignWithOqesRequestJson json = null;
		
		try {
		   json = gson.fromJson(toJson(content), SignWithOqesRequestJson.class);
		} catch (Throwable e){
		}
		if(json == null){
			throw new BadRequestException("Form provided was improperly formatted.");
		}
		
		String processType = json.getProcessType();
		String routingType = json.getRoutingType();
		RoutingSignatureJson routingSignature = json.getRoutingSignatureRecord();
		List<SignatureOqeJson> oqeList = json.getRoutingOqeList();
		
		JsonElement routingSignatureElement = Chason.convert(routingSignature);
		RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);
		
		routingSignatureJpa.setDateTime(new Timestamp(new Date().getTime()));
		// Setting the id to 0 since null is not allowed to be inserted. However, the table will take care of the autogeneration of a new Id.
		routingSignatureJpa.setId(0);
		
		List<String> requiredRoutingStrings = getRequiredRoutings(processType, routingType);
		
		checkForRequiredOqes(requiredRoutingStrings, oqeList);
		
		em.persist(routingSignatureJpa);
		
		//query the signature table to get record with same xref, user and HIGHEST id, so that
		//we can set that id on the oqe that goes into the oqe table
		long signatureId = getIdForOqe(routingSignatureJpa.getXrefId(), routingSignatureJpa.getUsername());
		
		for(SignatureOqeJson oqe : oqeList) {
			JsonElement signatureOqeElement = Chason.convert(oqe);
			SignatureOqe signatureOqeJpa = Chason.convert(em, SignatureOqe.class, signatureOqeElement);

			signatureOqeJpa.getId().setSignatureId(signatureId);
			em.persist(signatureOqeJpa);
		}
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
	}


	private List<String> getRequiredRoutings(String processType, String routingType){
		Query queryOqe = em.createQuery("Select a from RoutingTypeOqe a where a.id.processType = :arg1 and a.id.routingType = :arg2 and a.oqeRequired = 'Y'");

		queryOqe.setParameter("arg1", processType);
		queryOqe.setParameter("arg2", routingType);

		List<RoutingTypeOqe> requiredRoutings = queryOqe.getResultList();
		List<String> requiredRoutingStrings = new ArrayList<>();
		for(RoutingTypeOqe req : requiredRoutings) {
			requiredRoutingStrings.add(req.getOqeDisplayname());
		}
		
		return requiredRoutingStrings;
	}
	
	private void checkForRequiredOqes(List<String> requiredRoutingStrings, List<SignatureOqeJson> oqeList) {
		//if name of oqe matches up with required name from required oqe query, we need to make sure that value
		//is not blank or null.
		for(SignatureOqeJson oqe : oqeList) {
			if(oqe.getId()!=null) {
				if(requiredRoutingStrings.contains(oqe.getId().getName())) {
					if(oqe.getValue()!=null && !oqe.getValue().trim().isEmpty()) {
						throw new BadRequestException("Required oqe fields cannot be blank. The required oqe " + oqe.getId().getName() + " did not have a value.");
					}
				}
			}else {
				throw new BadRequestException("No Id was provided for the oqe record. The id is composed of a name as well as a signatureId.");
			}
		}	
	}
	
	private long getIdForOqe(String xref, String user) {
		Query queryId = em.createQuery("select max(a.id) from RoutingSignature a where a.xrefId = :arg1 and a.username = :arg2");
		
		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", user);
		
		List requiredRoutings = queryId.getResultList();
		
		long id = (long) requiredRoutings.get(0);
		
		return id;
	}

	@Override
	public String getOutput() {
		return Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(output)).generateJson());
	}
}
