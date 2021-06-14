package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.config.CPJProperties;

public class CheckForSuperUserTransaction extends Transaction{

	private String output;
	
	public CheckForSuperUserTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
		
//		CPJProperties cpjProps = new CPJProperties();
		
	    CPJProperties.loadPropertiesFile();
		
		System.out.println("Paperless User: " + CPJProperties.getUser());
		System.out.println("Paperless Password: " + CPJProperties.getPw());

	}

	@Override
	public void execute() {
		
		String isSuperUser = "N";
		
		//query authorization table and get list of appropriate user roles
		
		Query authQuery = em.createQuery("Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2");
		
		authQuery.setParameter("arg1", "SUPERUSER");
		authQuery.setParameter("arg2", "SUPERUSER");
		
		List<String> resultList = authQuery.getResultList();
		
		String[] userRoles = new String[0];
		String roles = "";
		
		if(resultList.size()>0) {
			roles = resultList.get(0);
			if(roles != null) {
				userRoles = roles.split(",");
			}
		}
		
		//checking for super user role
		boolean doesUserHavePermission = false;
		for(String role : userRoles) {
			if(sc.isCallerInRole(role.trim())) {
				doesUserHavePermission = true;
				break;
			}
		}
		
		//checking for userID
		if(doesUserHavePermission == false) {
			for(String role : userRoles) {
				if(sc.getCallerPrincipal().getName()!=null && sc.getCallerPrincipal().getName().equals(role.trim())) {
					doesUserHavePermission = true;
					break;
				}
			}
		}
		
		if(doesUserHavePermission == true) {
			isSuperUser = "Y";
		}
		
		SimpleResponse response = createResponse(isSuperUser);
		setOutput(response);
		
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
