package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;


public class VerifyWelderCountTransaction extends Transaction{
	//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
	private final String SIGNATURES_QUERY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'WELD INTERMEDIATE OR FINAL LAYER' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String OQE_QUERY = "SELECT a from SignatureOQES a where  a.id.signatureId = :arg1 and (a.name = 'WELD_LAYER' or a.name = 'WELDER_COUNT')";
	private String output;
	private String xrefId;
	private String xrefSeq;
	private String welderCount;
	private String currentLayer;

	public VerifyWelderCountTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String welderCount, String currentLayer) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.welderCount = welderCount;
		this.currentLayer = currentLayer;
		
	}

	@Override
	public void execute() {
		String isWelderCountCorrect = "Y";
		
		Query query = em.createQuery(SIGNATURES_QUERY);
		
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);
		
		List<RoutingSignature> resultList = query.getResultList();
		
		isWelderCountCorrect = verifyWelderCount(resultList);
		
		SimpleResponse response = createResponse(isWelderCountCorrect);
		
		setOutput(response);
		
	}

	private String verifyWelderCount(List<RoutingSignature> resultList) {
		Integer signsForCurrentLayer = 0;
		boolean welderCountMatches = true;
		boolean isFinalSignForLayer = false;
		
		System.out.println("verifyWelderCount results List size = " + resultList.size() );
		if(resultList.size()>0) {
			
			// for each signature record, we need to query the oqe table to get its corresponding WELD_LAYER and WELDER_COUNT oqes (based on signatureId)
			for(RoutingSignature result : resultList) {
				long signatureId = result.getId();
				Query query = em.createQuery(OQE_QUERY);
				query.setParameter("arg1", signatureId);
				List<SignatureOQES> resultListOqe = query.getResultList();
				String weldCount = "";
				String layer = "";
				
				System.out.println("SIgnature ID= " + signatureId );

				
				for(SignatureOQES oqe : resultListOqe) {
					if(oqe.getName() !=null && oqe.getName().trim().equals("WELDER_COUNT")) {
						weldCount = oqe.getValue();
					}
					else if(oqe.getName() !=null && oqe.getName().trim().equals("WELD_LAYER")) {
						layer = oqe.getValue();
					}
				}
				
				// if the layer is equal to the currentLayer we are on, then we need to grab the
				// welder count off of it
				if(layer != null && layer.equals(currentLayer)) {
					signsForCurrentLayer++;
					// check to make sure the welderCount that was entered matches the welder counts entered for previous signs
					if(!weldCount.equals(welderCount)) {
						welderCountMatches = false;
						break;
					}
				}
				
			}
			
			// If signs for current layer is 1 less than the welder count.. then we know this is the final sign for this layer.
			if(signsForCurrentLayer == (Integer.parseInt(welderCount)-1)) {
				isFinalSignForLayer = true;
			}
		}
		// if this is the first sign for weld int or final, and the weldercount is equal to 1, than this is the final sign for this layer
		else {
			if(welderCount != null && welderCount.trim().equals("1")) {
				isFinalSignForLayer=true;
			}
		}
		
		if(welderCountMatches==true && isFinalSignForLayer == true) {
			return "F";
		}
		else if(welderCountMatches==true){
			return "Y";
		}
		else {
			return "N";
		}
	}
	

	private SimpleResponse createResponse(String results) {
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
