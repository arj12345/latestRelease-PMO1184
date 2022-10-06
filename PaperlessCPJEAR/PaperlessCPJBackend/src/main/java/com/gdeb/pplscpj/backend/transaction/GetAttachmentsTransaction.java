package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AttachmentJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Attachment;
import com.gdeb.pplscpj.db.model.AttachmentPK;

public class GetAttachmentsTransaction extends Transaction{
	
	private final String ATTACHMENTS_QUERY = "Select a.id.xrefId, a.id.attachmentId, a.attachmentComment, a.attachmentFilename, a.attachmentTitle, a.attachmentType, "
			+ "a.badge, a.createdTime, a.modifiedBadge, a.modifiedComment, a.modifiedTime, a.processType, a.routingType, a.securityType, a.status, a.username, a.xrefSeq from Attachment a where a.id.xrefId = :arg1 and a.processType = :arg2 order by a.createdTime";
	private String xrefId;
	private String processType;
	private String output;
		
	public GetAttachmentsTransaction(EntityManager em, SessionContext sc, String xrefId, String processType) {
		super(em, sc);
		this.xrefId = xrefId;
		this.processType = processType;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(ATTACHMENTS_QUERY);
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", processType);
		
		List<Object[]> resultList = query.getResultList();
		
		System.out.println("TESTING CHECK HERE");
		System.out.println(resultList);
		
		List<Attachment> attachmentList = new ArrayList<Attachment>();
		
		for(Object[] i : resultList) {
			Attachment attachment = new Attachment();
			AttachmentPK attPK = new AttachmentPK();
			
			attPK.setXrefId((String)i[0]);
			attPK.setAttachmentId((long)i[1]);
			
			attachment.setId(attPK);
			attachment.setAttachmentComment((String)i[2]);
			attachment.setAttachmentFilename((String)i[3]);
			attachment.setAttachmentTitle((String)i[4]);
			attachment.setAttachmentType((String)i[5]);
			attachment.setBadge((String)i[6]);
			attachment.setCreatedTime((Timestamp)i[7]);
			attachment.setModifiedBadge((String)i[8]);
			attachment.setModifiedComment((String)i[9]);
			attachment.setModifiedTime((Timestamp)i[10]);
			attachment.setProcessType((String)i[11]);
			attachment.setRoutingType((String)i[12]);
			attachment.setSecurityType((String)i[13]);
			attachment.setStatus((String)i[14]);
			attachment.setUsername((String)i[15]);
			attachment.setXrefSeq((String)i[16]);
			
			
			attachmentList.add(attachment);
			
			System.out.println(i[0]);
			System.out.println(i[0].toString());
			
//			for(Object j : i) {
//				Field[] test = j.getClass().getDeclaredFields();
//				
//				for(Field k : test) {
//					System.out.println(k.getName());
//				}
//			}
		}
		
		List<AttachmentJson> converted = convert(attachmentList);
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
