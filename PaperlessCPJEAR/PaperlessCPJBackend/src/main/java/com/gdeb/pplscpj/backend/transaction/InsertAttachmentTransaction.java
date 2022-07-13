package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.LockModeType;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.db.model.AttachmentPK;
import com.gdeb.pplscpj.db.model.Overrides;
import com.gdeb.pplscpj.util.AlreadyExistsException;
import com.gdeb.rest.client.exception.BadRequestException;
import com.google.gson.JsonElement;

public class InsertAttachmentTransaction extends Transaction{

    private byte[] body;
    private String output;
    private final String ATTACHMENTS_QUERY = "Select a from Attachment a where a.id.xrefId = :arg1 and a.xrefSeq = :arg2 and a.attachmentTitle = :arg3";

    
    public InsertAttachmentTransaction(EntityManager em, SessionContext sc, byte[] body) {
	super(em, sc);
	this.body = body;
    }

    @Override
	public void execute() {
    	
    	Attachment record = null;
    	
		JsonElement json = null;
		try {
			// Convert from byte[] to JSON object thru the used of GSON..
			json = gson.fromJson(new String(body), JsonElement.class);
			// Covert JSON object to JPA
			record = Chason.convert(em, Attachment.class, json);
			
		} catch (Throwable e) {
			output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
			throw new BadRequestException("Form submitted was improperly formatted.");
		}
			
			// Check to see if attachment already exists		
			AttachmentPK pk = record.getId();
			String xrefId = pk.getXrefId();
			String xrefSeq = record.getXrefSeq();
			String attachmentTitle = record.getAttachmentTitle();
			
			Query query = em.createQuery(ATTACHMENTS_QUERY);
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", xrefSeq);
			query.setParameter("arg3", attachmentTitle);
			
			List<Attachment> resultList = query.getResultList();
			
			if(resultList != null && resultList.size()>0) {
				throw new AlreadyExistsException("The attachment name entered already exists for this xref and sequence");
			}
			
			
			record.setCreatedTime(new Timestamp(new Date().getTime()));
			
			//manage attachment_id here
			Query idQuery = em.createQuery("Select a from Attachment a where a.id.xrefId = :arg1 order by a.id.attachmentId desc");
			idQuery.setLockMode(LockModeType.PESSIMISTIC_WRITE); // This is JPQL's way of doing a SELECT FOR UPDATE statement
			idQuery.setParameter("arg1", xrefId);
			
			List<Attachment> idResultList = idQuery.getResultList();
		
			long counter = 1;
			
			if(idResultList.size() > 0) {
				counter = idResultList.get(0).getId().getAttachmentId();
				counter++;
			}
			
			record.getId().setAttachmentId(counter);
			
			em.persist(record);
			em.flush();
			em.getEntityManagerFactory().getCache().evictAll();

			output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());
		

	}

    @Override
    public String getOutput() {
	return output;
    }
	
}
