package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.google.common.collect.Lists;

public class GetPreviousSequenceStatusTransaction extends Transaction{
	private String output;
	private String xrefId;
	private String xrefSeq;

	public GetPreviousSequenceStatusTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
	}

	@Override
	public void execute() {
		Integer xrefSeqInt = Integer.parseInt(xrefSeq);
		
		Integer pastSequenceInt = xrefSeqInt - 1;
		
		String pastSeq = "";
		
		// if single digits, append a "0" to the front 
		if(pastSequenceInt<10) {
			pastSeq = "0" + Integer.toString(pastSequenceInt);
		}
		else {
			pastSeq = Integer.toString(pastSequenceInt);
		}
		
		//System.out.println("PAST SEQ: " + pastSeq);
		
		Query query = em.createQuery(
				"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");

		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", pastSeq);

		List<RoutingSignature> resultList = query.getResultList();

		List<RoutingSignatureJson> converted = convert(resultList);
		
		List<RoutingSignatureJson> listLastOfRoutingType = filterDownToLastOfRoutingType(converted);
		

		SimpleResponse response = createResponse(listLastOfRoutingType);

		setOutput(response);
	}

	private List<RoutingSignatureJson> filterDownToLastOfRoutingType(List<RoutingSignatureJson> routingList){
		List<RoutingSignatureJson> filteredList = Lists.newArrayList();
		
		
		RoutingSignatureJson previousRouting = null;
		for(int i = 0; i < routingList.size(); i++) {//RoutingSignatureJson routing : routingList) {
			// do this for the first in the list
			RoutingSignatureJson routing = routingList.get(i);
			
			if(i == 0) {
				previousRouting = routingList.get(0);
				continue;
			}
			
			
			
			
			// If the current routing = the previous, then we have not yet gotten to the last in a routing type group
			if(routing.getRoutingType().equals(previousRouting.getRoutingType()) && routing.getSubRoute().equals(previousRouting.getSubRoute())
					&& routing.getChangeNumber().equals(previousRouting.getChangeNumber())) {
				previousRouting = routing;
			}
			else {
				// Else, it is a new routing type, meaning we got to the last of a routing type and we want to add that to the filtered list
				filteredList.add(previousRouting);
				previousRouting = routing;
			}
			
			// The last in this list will be the last of a change # group for a routing
			// because of the way the logic is, this had to be added or the last routing would be skipped over
				if(i == routingList.size()-1) {
					filteredList.add(routing);
				}
		}
		
		return filteredList;
	}
	
	private List<RoutingSignatureJson> convert(List<RoutingSignature> results) {
		List<RoutingSignatureJson> output = new ArrayList<>();
		for (RoutingSignature signature : results) {
			output.add(new RoutingSignatureJson(signature));
		}

		return output;
	}

	@Override
	public String getOutput() {
		return output;
	}

	private SimpleResponse createResponse(List<RoutingSignatureJson> results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}
}
