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

		RoutingSignatureJson routingSignature = json.getRoutingSignatureRecord();
		List<SignatureOqeJson> oqeList = json.getRoutingOqeList();
		String processType = json.getProcessType();
		String routingType = json.getRoutingType();
		
		JsonElement routingSignatureElement = Chason.convert(routingSignature);
		RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);
		
		routingSignatureJpa.setDateTime(new Timestamp(new Date().getTime()));
		routingSignatureJpa.setId(0);
		
		Query queryOqe = em.createQuery("Select a from RoutingTypeOqe a where a.id.processType = :arg1 and a.id.routingType = :arg2 and a.oqeRequired = 'Y'");

		queryOqe.setParameter("arg1", processType);
		queryOqe.setParameter("arg2", routingType);

		List<RoutingTypeOqe> requiredRoutings = queryOqe.getResultList();
		List<String> requiredRoutingStrings = new ArrayList<>();
		for(RoutingTypeOqe req : requiredRoutings) {
			requiredRoutingStrings.add(req.getOqeDisplayname());
		}
		
		//if name of oqe matches up with required name from required oqe query, we need to make sure that value
		//is not blank or null.
		for(SignatureOqeJson oqe : oqeList) {
			if(requiredRoutingStrings.contains(oqe.getName())) {
				if(oqe.getValue()!=null && !oqe.getValue().trim().isEmpty()) {
					throw new BadRequestException("Required oqe fields cannot be blank. The required oqe " + oqe.getName() + " did not have a value.");
				}
			}
		}
		
		em.persist(routingSignatureJpa);
		
		for(SignatureOqeJson oqe : oqeList) {
			em.persist(oqe);
		}
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
	}



	

	@Override
	public String getOutput() {
		return Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(output)).generateJson());
	}
}
