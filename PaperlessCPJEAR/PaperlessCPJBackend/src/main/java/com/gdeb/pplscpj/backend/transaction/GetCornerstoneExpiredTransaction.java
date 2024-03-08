package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.UserTrainingJson;
import com.gdeb.pplscpj.db.model.UserTraining;

public class GetCornerstoneExpiredTransaction extends Transaction{
	
	private final String CORNERSTONE_QUERY = "Select a from UserTraining a where a.id.badge = :arg1";
	private String badge;
	private String output;
		
	public GetCornerstoneExpiredTransaction(EntityManager em, SessionContext sc, String badge) {
		super(em, sc);
		this.badge = badge;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(CORNERSTONE_QUERY);
		query.setParameter("arg1", badge);
		
		List<UserTraining> resultList = query.getResultList();
		
		System.out.println("CORNERSTONE QUERY RETURNED " + resultList.size() + " RESULTS");
		
		if(resultList.size() == 0) {
			String message = "The badge provided was not found in cornerstone";
			
			SimpleResponse response =  new SimpleResponse(false, GENERIC_FAILURE, Chason.convert(message));
			
			setOutput(response);
		}
		else {
			
			List<UserTraining> incompleteOrExpiredTrainings = getIncompleteOrExpired(resultList);
			
			List<UserTrainingJson> converted = convert(incompleteOrExpiredTrainings);
			SimpleResponse response = createResponse(converted);
			setOutput(response);
		}

	}

	private List<UserTrainingJson> convert(List<UserTraining> results) {
		List<UserTrainingJson> output = new ArrayList<>();
		for(UserTraining attachment : results){
			output.add(new UserTrainingJson(attachment));
		}
		
		return output;
	}

	private List<UserTraining> getIncompleteOrExpired(List<UserTraining> results){
		List<UserTraining> incompleteOrExpired = new ArrayList<>();
		
		for(UserTraining training : results) {
			if(training.getStatus()!=null && (training.getStatus().equals("Incomplete, Overdue") 
					|| training.getStatus().equals("Expired") ||  training.getStatus().equals("Failed"))) {
				incompleteOrExpired.add(training);
			}
		}
		
		return incompleteOrExpired;
	}
	
	private SimpleResponse createResponse(List<UserTrainingJson> results) {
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
