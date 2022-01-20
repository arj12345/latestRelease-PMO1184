package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.WebApplicationException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.util.UserAuthException;

public class DeleteForJFP2Transaction extends Transaction{
	private String output;
	private String xref;
	private String xrefSeq;
	private String processType;

	public DeleteForJFP2Transaction(EntityManager em, SessionContext sc, String xref, String xrefSeq, String processType) {
		super(em, sc);
		this.xref = xref;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
	}

	@Override
	public void execute() {

		boolean isSuperUser = checkForSuperUser(processType);
		
		if(isSuperUser == false) {
			//query authorization table and get list of appropriate user roles
			
			Query authQuery = em.createQuery("Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.signDetails = :arg3 and a.id.processType = :arg4");
			
			authQuery.setParameter("arg1", "DELETE");
			authQuery.setParameter("arg2", "DELETE");
			authQuery.setParameter("arg3", "Regular");
			authQuery.setParameter("arg4", processType);
			
			List<String> resultList = authQuery.getResultList();
			
			String[] userRoles = new String[0];
			String roles = "";
			
			if(resultList.size()>0) {
				roles = resultList.get(0);
				if(roles != null) {
					userRoles = roles.split(",");
				}
			}
			
			boolean doesUserHavePermission = false;
			for(String role : userRoles) {
				if(sc.isCallerInRole(role.trim())) {
					doesUserHavePermission = true;
					System.out.println("User has permission to sign with role " + role);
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
			
			if(doesUserHavePermission == false) {
				throw new UserAuthException("User does not have permissions to delete records");
			}
		}
		
		int deleteCount = 0;
		
		if(xref!=null) {
			xref = xref.trim();
		}
		if(xrefSeq!=null) {
			xrefSeq = xrefSeq.trim();
		}
		
		try {
		
		Query overallSeqQuery = em.createQuery("Select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		overallSeqQuery.setParameter("arg1", xref);
		overallSeqQuery.setParameter("arg2", xrefSeq);

		List<OverallXrefSeqData> overallSeqResultList = overallSeqQuery.getResultList();

		for(OverallXrefSeqData overallSeqRecord: overallSeqResultList) {
			em.remove(overallSeqRecord);
			deleteCount++;
		}
		
		Query overallDataquery = em.createQuery("Select a from OverallData a where a.xrefId = :arg1");
		
		overallDataquery.setParameter("arg1", xref);
		
		List<OverallData> overallDataResultList = overallDataquery.getResultList();

		for(OverallData overallDataRecord: overallDataResultList) {
			em.remove(overallDataRecord);
			deleteCount++;
		}
		
		Query routingsSummaryQuery = em.createQuery("Select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		routingsSummaryQuery.setParameter("arg1", xref);
		routingsSummaryQuery.setParameter("arg2", xrefSeq);

		List<RoutingsSummary> routingsSummaryResultList = routingsSummaryQuery.getResultList();

		for(RoutingsSummary routingsSummaryRecord: routingsSummaryResultList) {
			em.remove(routingsSummaryRecord);
			deleteCount++;
		}
		
		} catch (Throwable e) {
			throw new WebApplicationException("An error occurred attempting to delete records.");
		}
		
		String responseString = "Operation completed successfully, " + String.valueOf(deleteCount) + " records deleted.";
		
		SimpleResponse response = createResponse(responseString);
		setOutput(response);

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

	private SimpleResponse createResponse(String result) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(result));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}
}
