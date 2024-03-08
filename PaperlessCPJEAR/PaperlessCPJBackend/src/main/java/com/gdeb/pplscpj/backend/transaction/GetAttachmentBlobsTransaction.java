package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AttachmentBlobsResponseJson;
import com.gdeb.pplscpj.backend.json.BlobSeqAndIdJson;
import com.gdeb.pplscpj.backend.json.GetAttachmentBlobsRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;

public class GetAttachmentBlobsTransaction extends Transaction{
	
	private byte[] content;
	private final String ATTACHMENTS_BLOB_QUERY = "Select a.xrefSeq, a.attachment from Attachment a where a.id.xrefId = :arg1 and a.id.attachmentId = :arg2";
	private String output;
		
	public GetAttachmentBlobsTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {
		
		GetAttachmentBlobsRequestJson blobRequest = null;

		try {
			blobRequest = gson.fromJson(toJson(content), GetAttachmentBlobsRequestJson.class);
		} catch (Throwable e) {
			e.printStackTrace();
		}
		if (blobRequest == null) {
			throw new BadRequestException("Form provided was improperly formatted.");
		}
		
		String xrefId = blobRequest.getXrefId();
		List<Integer> attachmentIds = blobRequest.getAttachmentIds();
		
		List<BlobSeqAndIdJson> blobsList = new ArrayList<>();
		
		for(Integer attId : attachmentIds) {
			Query query = em.createQuery(ATTACHMENTS_BLOB_QUERY);
			query.setParameter("arg1", xrefId);
			query.setParameter("arg2", attId);
			
			List<Object[]> resultList = query.getResultList();
			
			BlobSeqAndIdJson blobSeqAndId = new BlobSeqAndIdJson();
			blobSeqAndId.setAttachmentId(attId);
			
			for(Object[] i : resultList) {
				blobSeqAndId.setXrefSeq((String)i[0]);
				blobSeqAndId.setAttachment((byte[])i[1]);
				
				blobsList.add(blobSeqAndId);
				
			}
		}
		
		AttachmentBlobsResponseJson responseJson = new AttachmentBlobsResponseJson();

		responseJson.setXrefId(xrefId);
		responseJson.setBlobAndInfoList(blobsList);

		SimpleResponse response = createResponse(responseJson);
		setOutput(response);
	}


	private SimpleResponse createResponse(AttachmentBlobsResponseJson results) {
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
