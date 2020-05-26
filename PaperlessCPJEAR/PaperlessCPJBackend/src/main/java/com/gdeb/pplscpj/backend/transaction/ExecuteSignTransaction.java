package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;

public class ExecuteSignTransaction extends Transaction{

	private byte[] content;
	private String output;

	public ExecuteSignTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em,sc);
		this.content = content;
	}

	@Override
	public void execute() {
		RoutingSignatureJson json = null;
		try {
			json = gson.fromJson(toJson(content), RoutingSignatureJson.class);
		} catch (Throwable e){
		}
		if(json == null){
			throw new BadRequestException("Form provided was improperly formatted.");
		}

		String xrefId = json.getXrefId();
		String xrefSeq = json.getXrefSeq();
		String signType = json.getSignType();
		String userName = json.getUsername();
		String badge = json.getBadge();
		String routingType = json.getRoutingType();
		String comments = json.getComments();

		
		Query query = em.createNativeQuery("INSERT INTO ROUTING_SIGNATURES(XREF_ID, XREF_SEQ, SIGN_TYPE,USERNAME,BADGE,ROUTING_TYPE,COMMENTS) "
				+ "VALUES(?,?,?,?,?,?,?)");
		
		
		query.setParameter(1, xrefId);
		query.setParameter(2, xrefSeq);
		query.setParameter(3, signType);
		query.setParameter(4, userName);
		query.setParameter(5, badge);
		query.setParameter(6, routingType);
		query.setParameter(7, comments);

		query.executeUpdate();
		
	}



	

	@Override
	public String getOutput() {
		return Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(output)).generateJson());
	}
}
