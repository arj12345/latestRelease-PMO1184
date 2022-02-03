package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesAndFillersJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.gdeb.pplscpj.db.model.SignatureOqePK;
import com.google.common.collect.Lists;

public class GetPolyFirstLayerTypeTransaction extends Transaction{

	private String output;
	private String xrefId;
	private String xrefSeq;
	
	public GetPolyFirstLayerTypeTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
	}

	@Override
	public void execute() {
		String polyType = "";
		
		Query query = em.createQuery(
				"Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'PLY LAYER' and a.signType != 'K' and a.signType != 'Z' and a.routingType = b.id.routingType and a.kicked = null order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");
		
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);

		List<RoutingSignature> resultList = query.getResultList();

		for (RoutingSignature rs : resultList) {
			long signatureId = rs.getId();

			// Create query to find all the matching signature OQE records using this
			// foreign key id
			Query signatureOQEQuery = em
					.createQuery("Select a from SignatureOqe a where a.id.signatureId = :arg1 order by a.counter");
			signatureOQEQuery.setParameter("arg1", signatureId);

			

			List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();


			for (SignatureOqe signOQE : signatureOQEs) {
				SignatureOqePK signaturePK = signOQE.getId();
				if(signaturePK.getName() != null && signaturePK.getName().equals("POLY_TYPE")) {
					if(signOQE.getValue() != null) {
						polyType = signOQE.getValue();
					}
				}
			}

			if(polyType != "") {
				break;
			}

		}

		SimpleResponse response = createResponse(polyType);
		setOutput(response);
		
	}

	private SimpleResponse createResponse(String result) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(result));
	}

	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}
	
}
