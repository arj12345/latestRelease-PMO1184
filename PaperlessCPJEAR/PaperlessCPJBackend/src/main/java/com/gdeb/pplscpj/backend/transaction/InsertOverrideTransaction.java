package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.LockModeType;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Overrides;
import com.gdeb.pplscpj.db.model.OverridesPK;
import com.gdeb.pplscpj.util.AlreadyExistsException;
import com.gdeb.pplscpj.util.UserAuthException;
import com.gdeb.rest.client.exception.BadRequestException;
import com.google.gson.JsonElement;

public class InsertOverrideTransaction extends Transaction{

    private byte[] body;
    private String output;

    public InsertOverrideTransaction(EntityManager em, SessionContext sc, byte[] body) {
	super(em, sc);
	this.body = body;
    }

    @Override
	public void execute() {

    	String xrefId = "";
    	String xrefSeq = "";
    	String processType = "";
    	String routingType = "";
    	String badge = "";
    	String validationType = "";
    	
    	Overrides record = null;
    	
		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			record = Chason.convert(em, Overrides.class, json);
			
			OverridesPK pk = record.getId();
			
			xrefId = pk.getXrefId();
			xrefSeq = pk.getXrefSeq();
			processType = pk.getProcessType();
			routingType = pk.getRoutingType();
			badge = pk.getBadge();
			validationType = pk.getValidationType();
			
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}
			
		boolean isSuperUser = checkForSuperUser(processType);
		
		if (isSuperUser == false) {
			// query authorization table and get list of appropriate user roles
			String authValidationType = "";
			if(validationType != null && validationType.equals("WELDING ENGINEERING")){
				authValidationType = "OVERRIDE_WELD_ENG";
			}
			else if(validationType != null && validationType.equals("SUPER INTENDENT")) {
				authValidationType = "OVERRIDE_SUP_INT";
			}
			else if(validationType != null && (validationType.equals("MIC PART 1") || validationType.equals("MIC PART 2"))) {
				authValidationType = "OVERRIDE_MIC";
			}
			else {
				authValidationType = "OVERRIDE_" + validationType.toUpperCase();
			}

			System.out.println("Override test " + authValidationType);
			System.out.println(processType);
			System.out.println(sc.getCallerPrincipal().getName());
			
			Query authQuery = em.createQuery(
					"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.signDetails = :arg3 and a.id.processType = :arg4");

			authQuery.setParameter("arg1", authValidationType);
			authQuery.setParameter("arg2", authValidationType);
			authQuery.setParameter("arg3", "Regular");
			authQuery.setParameter("arg4", processType);

			List<String> resultList = authQuery.getResultList();

			String[] userRoles = new String[0];
			String roles = "";

			if (resultList.size() > 0) {
				roles = resultList.get(0);
				if (roles != null) {
					userRoles = roles.split(",");
				}
			}

			boolean doesUserHavePermission = false;
			for (String role : userRoles) {
				if (sc.isCallerInRole(role.trim())) {
					doesUserHavePermission = true;
					System.out.println("User has permission to add override with role " + role);
					break;
				}
			}

			// checking for userID
			if (doesUserHavePermission == false) {
				for (String role : userRoles) {
					if (sc.getCallerPrincipal().getName() != null
							&& sc.getCallerPrincipal().getName().equals(role.trim())) {
						doesUserHavePermission = true;
						break;
					}
				}
			}

			if (doesUserHavePermission == false) {
				throw new UserAuthException(
						"User does not have permissions to add an override for the override type: " + validationType);
			}
		}
			
			Query query = em.createQuery("Select a from Overrides a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4 and a.id.badge = :arg5 and a.id.validationType = :arg6 order by a.id.counter desc");
			query.setLockMode(LockModeType.PESSIMISTIC_WRITE); // This is JPQL's way of doing a SELECT FOR UPDATE statement
			
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			query.setParameter("arg3", processType);
			query.setParameter("arg4", routingType);
			query.setParameter("arg5", badge);
			query.setParameter("arg6", validationType);
			
			List<Overrides> resultList = query.getResultList();
			
			for(Overrides override : resultList) {
				if(override.getActive() !=null && override.getActive().equals("Y")) {
					//throw error that there is already an active override for this PK
					throw new AlreadyExistsException("The override you are trying to add already exists and is active for the badge entered");
				}
			}
			long counter = 1;
			
			if(resultList.size() > 0) {
				counter = resultList.get(0).getId().getCounter();
				counter++;
			}
			
			record.getId().setCounter(counter);
			record.setEnabledTime(new Timestamp(new Date().getTime()));
			
			em.persist(record);
			em.flush();
			em.getEntityManagerFactory().getCache().evictAll();

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());
		

	}
    
    private boolean checkForSuperUser(String processType) {
		boolean isSuperUser = false;

		// query authorization table and get list of appropriate user roles

		Query authQuery = em.createQuery(
				"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.processType = :arg3");

		authQuery.setParameter("arg1", "SUPERUSER");
		authQuery.setParameter("arg2", "SUPERUSER");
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

		// checking for super user role
		for (String role : userRoles) {
			if (sc.isCallerInRole(role.trim())) {
				isSuperUser = true;
				break;
			}
		}

		// checking for userID
		if (isSuperUser == false) {
			for (String role : userRoles) {
				if (sc.getCallerPrincipal().getName() != null
						&& sc.getCallerPrincipal().getName().equals(role.trim())) {
					isSuperUser = true;
					break;
				}
			}
		}

		return isSuperUser;
	}

    @Override
    public String getOutput() {
	return output;
    }
	
}
