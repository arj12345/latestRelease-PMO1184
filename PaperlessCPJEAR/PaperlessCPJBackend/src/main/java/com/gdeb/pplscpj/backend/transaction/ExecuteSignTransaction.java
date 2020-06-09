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
import com.gdeb.pplscpj.db.model.OverallData;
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
		String jointNumber = json.getJointNumber();
		String hull = json.getHull();
		String action = json.getAction();
		String condition = json.getCondition();
		RoutingSignatureJson routingSignature = json.getRoutingSignatureRecord();
		List<SignatureOqeJson> oqeList = json.getRoutingOqeList();
		
		JsonElement routingSignatureElement = Chason.convert(routingSignature);
		RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);
		
		String routingType = routingSignatureJpa.getRoutingType();
		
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
		
		
		String nextRouting = getNextRouting(routingType, processType, action, condition);
		
		insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType, routingType, jointNumber, hull, nextRouting, routingSignatureJpa.getDateTime());

		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
		
		SimpleResponse response = createResponse(nextRouting);
		setOutput(response);
	}

	private SimpleResponse createResponse(String results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}
	
	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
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

	private String getNextRouting(String routingType, String processType, String action, String condition) {
		Query queryId = em.createQuery("select a.id.nextRoutingType from StateTransition a where a.id.currentRoutingType = :arg1 and a.id.processType = :arg2"
				+ " and a.action = :arg3 and a.condition = :arg4");
		
		queryId.setParameter("arg1", routingType);
		queryId.setParameter("arg2", processType);
		queryId.setParameter("arg3", action);
		queryId.setParameter("arg4", condition);
		
		// Need to get a "List" when you get the query results, however this should always just be one record.
		List<String> nextRoutingList = queryId.getResultList();
		
		String nextRouting= "";
		
		if(nextRoutingList!=null) {
			nextRouting = nextRoutingList.get(0);
		}
		else {
			throw new BadRequestException("Unable to find next routing/state in the state transition table"); 
		}
		
		return nextRouting;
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
		
		//If we get COMPLETE back from the state transition table, that means we have signed off on FINAL NDT, in that case
		//we want to set the routing to stay at FINAL NDT, but have the status set to signed
		if(determineIfXrefComplete(nextRouting)) {
			overallDataJpa.setStatus("S");
			overallDataJpa.setCurrentRouting(routingType);
		}
		//If we do not get COMPLETE back from the state transition table, then we are moving on to our next routing step
		//in that case we will set the current routing to the one we will be transitioning to, and set the status to open
		else {
			overallDataJpa.setStatus("O");
			overallDataJpa.setCurrentRouting(nextRouting);
		}
		
		// if the xref already exists in the table, we need to update the record
		if(overallDataList.size()>0) {
			em.merge(overallDataJpa);
		}
		// if the xref does not yet exist, we need to insert it into the table
		else {
			em.persist(overallDataJpa);
		}
	}
	
	private boolean determineIfXrefComplete(String nextRouting) {
		if(nextRouting.equals("COMPLETE")) {
			return true;
		}
		else {
			return false;
		}
	}
	
	@Override
	public String getOutput() {
		return Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(output)).generateJson());
	}
}
