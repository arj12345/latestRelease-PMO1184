package com.gdeb.pplscpj.backend.transaction;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesAndFillersJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.google.common.collect.Lists;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import java.util.ArrayList;
import java.util.List;

//PMO-798 - FLEXHOSE
public class GetXREFsSignatureDataTransaction extends Transaction {

	private String output;
	private String processType;
	private String hullNumber;

	public GetXREFsSignatureDataTransaction(EntityManager em, SessionContext sc, String processType, String hullNumber) {
		super(em, sc);
		this.processType = processType;
		this.hullNumber = hullNumber;
	}

	@Override
	public void execute() {

		Query query = em.createQuery("Select a from OverallData a where a.processType = :arg1 and a.hull = :arg2");

		query.setParameter("arg1", processType);
		query.setParameter("arg2", hullNumber);

		List<OverallData> overallDataResultList = query.getResultList();
		List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList = Lists.newArrayList();

		for (OverallData odr : overallDataResultList) {
			Query query2 = em.createQuery(
					"Select a from RoutingSignature a, Routing b, OverallData c where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and a.xrefId = c.xrefId and b.id.processType = c.processType order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");

			query2.setParameter("arg1", odr.getXrefId());
			query2.setParameter("arg2", odr.getCurrentXrefSeq());

			List<RoutingSignature> resultList = query2.getResultList();


			for (RoutingSignature rs : resultList) {
				long signatureId = rs.getId();

//			System.out.println("Signature ID=" + signatureId);

				// Create query to find all the matching signature Filler records using this
				// foreign key id
				Query signatureOQESQuery = em
						.createQuery("Select a from SignatureOQES a where a.id.signatureId = :arg1 order by a.id.counter1, a.id.counter2");
				signatureOQESQuery.setParameter("arg1", signatureId);

				List<SignatureOQES> signatureOQES = signatureOQESQuery.getResultList();

				List<SignatureOQESJson> convertedSignatureOQES = convertSignatureOQES(signatureOQES);


				SignatureWithOqesAndFillersJson signatureWithOQEsAndFillers = new SignatureWithOqesAndFillersJson(
						new RoutingSignatureJson(rs), convertedSignatureOQES);

				signsWithOQEsFillersList.add(signatureWithOQEsAndFillers);

			}
		}

		SimpleResponse response = createResponse(signsWithOQEsFillersList);
		setOutput(response);

	}

	private List<RoutingSignatureJson> convert(List<RoutingSignature> results) {
		List<RoutingSignatureJson> output = new ArrayList<>();
		for (RoutingSignature signature : results) {
			output.add(new RoutingSignatureJson(signature));
		}

		return output;
	}

	private List<SignatureOQESJson> convertSignatureOQE(List<SignatureOQES> results) {
		List<SignatureOQESJson> output = new ArrayList<>();
		for (SignatureOQES signatureOQE : results) {
			output.add(new SignatureOQESJson(signatureOQE));
		}

		return output;
	}
	
	private List<SignatureOQESJson> convertSignatureOQES(List<SignatureOQES> results) {
		List<SignatureOQESJson> output = new ArrayList<>();
		for (SignatureOQES s : results) {
			output.add(new SignatureOQESJson(s));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<SignatureWithOqesAndFillersJson> results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}

}
