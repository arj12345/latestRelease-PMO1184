package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AttachmentJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Attachment;

public class GetAttachmentsTransaction extends Transaction{
	
	private final String ATTACHMENTS_QUERY = "Select a from Attachments a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3";
	private String xrefId;
	private String xrefSeq;
	private String processType;
	private String output;
		
	public GetAttachmentsTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String processType) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(ATTACHMENTS_QUERY);
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);
		query.setParameter("arg3", processType);
		
		List<Attachment> resultList = query.getResultList();
		
		List<AttachmentJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
	}

	private List<AttachmentJson> convert(List<Attachment> results) {
		List<AttachmentJson> output = new ArrayList<>();
		for(Attachment attachment : results){
			output.add(new AttachmentJson(attachment));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<AttachmentJson> results) {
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
