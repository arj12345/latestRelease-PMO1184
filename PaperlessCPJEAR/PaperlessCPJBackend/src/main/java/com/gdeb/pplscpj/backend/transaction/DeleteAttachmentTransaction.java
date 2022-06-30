package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.WebApplicationException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.DeleteAttachmentRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Attachment;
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
		
		DeleteAttachmentRequestJson request = null;
    	
		JsonElement json = null;
		
    	String xrefId = "";
    	String processType = "";
    	String attachmentTitle = "";
		
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			request = Chason.convert(em, DeleteAttachmentRequestJson.class, json);
			
			xrefId = request.getXrefId();
			processType = request.getProcessType();
			attachmentTitle = request.getAttachmentTitle();
			
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}
		
		try {
		
		Query attachmentQuery = em.createQuery("Select a from Attachment a where a.id.xrefId = :arg1 and a.id.processType = :arg2 and a.id.attachmentTitle = :arg3");

		attachmentQuery.setParameter("arg1", xrefId);
		attachmentQuery.setParameter("arg2", processType);
		attachmentQuery.setParameter("arg3", attachmentTitle);

		List<Attachment> attachmentQueryResultList = attachmentQuery.getResultList();

		for(Attachment attachmentRecord : attachmentQueryResultList) {
			em.remove(attachmentRecord);
		}
		
		} catch (Throwable e) {
			throw new WebApplicationException("An error occurred attempting to delete records.");
		}
		
		String responseString = "Operation completed successfully"; // " + String.valueOf(deleteCount) + " records deleted.";
		
		SimpleResponse response = createResponse(responseString);
		setOutput(response);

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

