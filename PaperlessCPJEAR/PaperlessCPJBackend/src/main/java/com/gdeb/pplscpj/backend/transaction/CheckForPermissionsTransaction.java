package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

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
		
		String isSuperUser = "N";
		String isAuthorizedForAttDelete = "N";
		String isAuthorizedForAttAdd = "N";
		
		boolean superUser = checkForSuperUser(processType);
		boolean authorizedDelete = checkForDeleteAttachmentRole(processType);
		boolean authorizedAdd = checkForAddAttachmentRole(processType);
		
		if(superUser == true) {
			isSuperUser = "Y";
		}
		if(authorizedDelete == true) {
			isAuthorizedForAttDelete = "Y";
		}
		if(authorizedAdd == true) {
			isAuthorizedForAttAdd = "Y";
		}
		
		CheckForPermissionsResponse permissionsResponse = new CheckForPermissionsResponse(isSuperUser, isAuthorizedForAttDelete, isAuthorizedForAttAdd);
		
		SimpleResponse response = createResponse(permissionsResponse);
		setOutput(response);
		
	}
	
	private boolean checkForSuperUser(String processType) {
		//query authorization table and get list of appropriate user roles
		
		Query authQuery = em.createQuery(
				"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.processType = :arg3");

		authQuery.setParameter("arg1", "SUPERUSER");
		authQuery.setParameter("arg2", "SUPERUSER");
		authQuery.setParameter("arg3", processType);
		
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
		
		return doesUserHavePermission;
	}
	
	private boolean checkForDeleteAttachmentRole(String processType) {
		boolean isAuthorized = false;

		// query authorization table and get list of appropriate user roles

		Query authQuery = em.createQuery(
				"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.processType = :arg3");

		authQuery.setParameter("arg1", "DELETE_ATTACHMENT");
		authQuery.setParameter("arg2", "DELETE_ATTACHMENT");
		authQuery.setParameter("arg3", processType);
		

		List<String> resultList = authQuery.getResultList();

		String[] userRoles = new String[0];
		String roles = "";

		if (resultList.size() > 0) {
			roles = resultList.get(0);
			if (roles != null) {
				userRoles = roles.split(",");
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

		return isAuthorized;
	}
	
	private boolean checkForAddAttachmentRole(String processType) {
		boolean isAuthorized = false;

		// query authorization table and get list of appropriate user roles

		Query authQuery = em.createQuery(
				"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.processType = :arg3");

		authQuery.setParameter("arg1", "ADD_ATTACHMENT");
		authQuery.setParameter("arg2", "ADD_ATTACHMENT");
		authQuery.setParameter("arg3", processType);
		

		List<String> resultList = authQuery.getResultList();

		String[] userRoles = new String[0];
		String roles = "";

		if (resultList.size() > 0) {
			roles = resultList.get(0);
			if (roles != null) {
				userRoles = roles.split(",");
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

		return isAuthorized;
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
