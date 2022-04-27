package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.Query;
import javax.persistence.EntityManager;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.SignatureOqe;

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
		
		
		// We need to get the oqe from the pending kick sign from the current layer we are on. This signature will have the final layer oqe if it is the final layer
		Query query = em.createQuery(
				"Select a.id from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.subRoute = :arg3 and a.routingType = 'WELD INT OR FINAL' and a.signType = 'K' and a.pending = 'P'");

		BigDecimal subRoute = new BigDecimal(weldLayer);
		
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);
		query.setParameter("arg3", subRoute);
		
		List<Long> resultList = (List<Long>)query.getResultList();
		
		for(Long sigId : resultList){
			Query oqeQuery = em.createQuery("SELECT a from SignatureOqe a where  a.id.signatureId = :arg1");
			oqeQuery.setParameter("arg1", sigId);
			
			List<SignatureOqe> resultListOqe = oqeQuery.getResultList();
			
			for(SignatureOqe oqe : resultListOqe){
				if(oqe.getId().getName() !=null && oqe.getId().getName().trim().equals("FINAL_LAYER")) {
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
