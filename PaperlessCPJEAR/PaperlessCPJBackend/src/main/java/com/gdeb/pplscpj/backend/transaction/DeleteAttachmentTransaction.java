package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.WebApplicationException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.DeleteOrDeactivateAttachmentRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.util.UserAuthException;
import com.gdeb.rest.client.exception.BadRequestException;
import com.google.gson.JsonElement;

public class DeleteAttachmentTransaction extends Transaction{
	
	private byte[] body;
	private String output;

	public DeleteAttachmentTransaction(EntityManager em, SessionContext sc, byte[] body) {
		super(em, sc);
		this.body = body;
	}

	@Override
	public void execute() {
		
		
		DeleteOrDeactivateAttachmentRequestJson request = null;
    	
		JsonElement json = null;
		
    	String xrefId = "";
    	long attachmentId;
    	String modifiedBadge = "";
    	String modifiedComment = "";
    	String processType = "";
		
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			request = Chason.convert(em, DeleteOrDeactivateAttachmentRequestJson.class, json);
			
			xrefId = request.getXrefId();
			attachmentId = request.getAttachmentId();
			modifiedBadge = request.getModifiedBadge();
			modifiedComment = request.getModifiedComment();
			processType = request.getProcessType();
			
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}
		
		boolean isAuthorizedToDelete = checkForDeleteAttachmentRole(processType);
		
		if(isAuthorizedToDelete == false) {
			throw new UserAuthException(
					"User does not have permission to delete " + processType + " attachments");
		}

		
		try {
		
		Query attachmentQuery = em.createQuery("Select a from Attachment a where a.id.xrefId = :arg1 and a.id.attachmentId = :arg2");

		attachmentQuery.setParameter("arg1", xrefId);
		attachmentQuery.setParameter("arg2", attachmentId);

		List<Attachment> attachmentQueryResultList = attachmentQuery.getResultList();

		for(Attachment attachmentRecord : attachmentQueryResultList) {
			//em.remove(attachmentRecord); // change so that instead of a true delete, we are going to update the record
			attachmentRecord.setAttachment(null);
			attachmentRecord.setModifiedTime(new Timestamp(new Date().getTime()));
			attachmentRecord.setModifiedBadge(modifiedBadge);
			attachmentRecord.setModifiedComment(modifiedComment);
			attachmentRecord.setStatus("DELETED");
			
			em.merge(attachmentRecord);
		}
		
		} catch (Throwable e) {
			throw new WebApplicationException("An error occurred attempting to delete records.");
		}
		
		String responseString = "Operation completed successfully"; // " + String.valueOf(deleteCount) + " records deleted.";
		
		SimpleResponse response = createResponse(responseString);
		
		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();
		
		setOutput(response);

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

