package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.UserCertificationsJson;
import com.gdeb.pplscpj.db.model.UserCertifications;

public class GetExpiredUserCertificationsTransaction extends Transaction{
	
	private final String USER_CERTIFICATIONS_QUERY = "Select a from UserCertifications a where a.id.badge = :arg1";
	private String badge;
	private String output;
		
	public GetExpiredUserCertificationsTransaction(EntityManager em, SessionContext sc, String badge) {
		super(em, sc);
		this.badge = badge;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(USER_CERTIFICATIONS_QUERY);
		query.setParameter("arg1", badge);
		
		List<UserCertifications> resultList = query.getResultList();
		
		System.out.println("USER CERTIFICATIONS QUERY RETURNED " + resultList.size() + " RESULTS");
		
		if(resultList.size() == 0) {
			String message = "The badge provided was not found in the User Certifications view";
			
			SimpleResponse response =  new SimpleResponse(false, GENERIC_FAILURE, Chason.convert(message));
			
			setOutput(response);
		}
		else {
			
			List<UserCertifications> incompleteOrExpiredTrainings = getIncompleteOrExpired(resultList);
			
			List<UserCertificationsJson> converted = convert(incompleteOrExpiredTrainings);
			SimpleResponse response = createResponse(converted);
			setOutput(response);
		}

	}

	private List<UserCertificationsJson> convert(List<UserCertifications> results) {
		List<UserCertificationsJson> output = new ArrayList<>();
		for(UserCertifications attachment : results){
			output.add(new UserCertificationsJson(attachment));
		}
		
		return output;
	}

	private List<UserCertifications> getIncompleteOrExpired(List<UserCertifications> results){
		List<UserCertifications> incompleteOrExpired = new ArrayList<>();
		
		for(UserCertifications training : results) {
			if(training.getStatus()!=null && (training.getStatus().equals("Incomplete, Overdue")
					|| training.getStatus().equals("Incomplete") || training.getStatus().equals("Expired")
					||  training.getStatus().equals("Failed"))) {
				incompleteOrExpired.add(training);
			}
		}
		
		return incompleteOrExpired;
	}
	
	private SimpleResponse createResponse(List<UserCertificationsJson> results) {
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
