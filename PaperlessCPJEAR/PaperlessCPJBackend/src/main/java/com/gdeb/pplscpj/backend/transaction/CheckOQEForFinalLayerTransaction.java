package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.Query;
import javax.persistence.EntityManager;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.SignatureOQES;

public class CheckOQEForFinalLayerTransaction extends Transaction{

	private String output;
    private String xrefId;
    private String xrefSeq;
    private String weldLayer;
	
	public CheckOQEForFinalLayerTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String weldLayer) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.weldLayer = weldLayer;
	}

	@Override
	public void execute() {
		String finalLayerAnswer = "N";
		
		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
		// We need to get the oqe from the pending kick sign from the current layer we are on. This signature will have the final layer oqe if it is the final layer
		Query query = em.createQuery(
				"Select a.id from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.subRoute = :arg3 and a.routingType = 'WELD INTERMEDIATE OR FINAL LAYER' and a.signType = 'K' and a.pending = 'P'");

		BigDecimal subRoute = new BigDecimal(weldLayer);
		
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);
		query.setParameter("arg3", subRoute);
		
		List<Long> resultList = (List<Long>)query.getResultList();
		
		for(Long sigId : resultList){
			Query oqeQuery = em.createQuery("SELECT a from SignatureOQES a where  a.id.signatureId = :arg1");
			oqeQuery.setParameter("arg1", sigId);
			
			List<SignatureOQES> resultListOqe = oqeQuery.getResultList();
			
			for(SignatureOQES oqe : resultListOqe){
				if(oqe.getName() !=null && oqe.getName().trim().equals("FINAL_LAYER")) {
					String finalLayer = oqe.getValue();
					if(finalLayer!=null && finalLayer.equals("YES")){
						finalLayerAnswer = "Y";
					}
				}
			}
		}
		
		SimpleResponse response = createResponse(finalLayerAnswer);
		
		setOutput(response);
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
