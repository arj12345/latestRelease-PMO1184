package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.CheckForPermissionsResponse;
import com.gdeb.pplscpj.backend.json.SimpleResponse;

public class CheckForPermissionsTransaction extends Transaction{

	private String output;
	String processType;
	
	public CheckForPermissionsTransaction(EntityManager em, SessionContext sc, String processType) {
		super(em, sc);
		this.processType = processType;
	}

	@Override
	public void execute() {
		
		String isSuperUser = checkForRole(processType, "SUPERUSER");
		String isAuthorizedForAttDelete = checkForRole(processType, "DELETE_ATTACHMENT");
		String isAuthorizedForAttAdd = checkForRole(processType, "ADD_ATTACHMENT");
		String isAuthorizedForCutChit = checkForRole(processType, "CUT CHIT");
		String isAuthorizedForRework = checkForRole(processType, "REWORK");
		String isAuthorizedForEditorial = checkForRole(processType, "EDITORIAL");
		String isAuthorizedForAnyOverrides = checkForRole(processType, "OVERRIDE%");
		
		CheckForPermissionsResponse permissionsResponse = new CheckForPermissionsResponse(isSuperUser, isAuthorizedForAttDelete, isAuthorizedForAttAdd, isAuthorizedForCutChit, isAuthorizedForRework, isAuthorizedForEditorial, isAuthorizedForAnyOverrides);
		
		SimpleResponse response = createResponse(permissionsResponse);
		setOutput(response);
		
	}
	
	private String checkForRole(String processType, String roleString) {
		boolean isAuthorized = false;
		String userHasRole = "N";
		
		// query authorization table and get list of appropriate user roles

		String query = "Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.processType = :arg3";
		
		if(roleString.equals("OVERRIDE%")) {
			query = "Select a.rolesAllowed from Authorization a where upper(a.id.action) like :arg1 and upper(a.id.signType) like :arg2 and a.id.processType = :arg3";
		}
		
		Query authQuery = em.createQuery(query);

		authQuery.setParameter("arg1", roleString);
		authQuery.setParameter("arg2", roleString);
		authQuery.setParameter("arg3", processType);
		

		List<String> resultList = authQuery.getResultList();

		Set<String> userRoles = new HashSet<String>();

		if (resultList.size() > 0) {
			for(String roles : resultList) {
				if(roles != null && !roles.isEmpty()) {
					String[] tempRoles = roles.split(",");
					for(String temp : tempRoles) {
						userRoles.add(temp);
					}
				}
			}
		}

		// checking for delete attachment role
		for (String role : userRoles) {
			if (sc.isCallerInRole(role.trim())) {
				isAuthorized = true;
				break;
			}
		}

		// checking for userID
		if (isAuthorized == false) {
			for (String role : userRoles) {
				if (sc.getCallerPrincipal().getName() != null
						&& sc.getCallerPrincipal().getName().equals(role.trim())) {
					isAuthorized = true;
					break;
				}
			}
		}

		if(isAuthorized) {
			userHasRole = "Y";
		}
		
		return userHasRole;
	}

	private SimpleResponse createResponse(CheckForPermissionsResponse results) {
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
