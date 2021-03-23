package com.gdeb.pplscpj.backend.transaction;


import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.OverallXrefSeqDataJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;

public class GetOverallSeqDataForXrefTransaction extends Transaction{

	    private String output;
	    private String xrefId;
		
		public GetOverallSeqDataForXrefTransaction(EntityManager em, SessionContext sc, String xrefId) {
			super(em, sc);
			this.xrefId = xrefId;
		}

		@Override
		public void execute() {
			
			Query query = em.createQuery("Select a from OverallXrefSeqData a where a.id.xrefId = :arg1");
			
			query.setParameter("arg1", xrefId);
			
			List<OverallXrefSeqData> resultList = query.getResultList();
			List<OverallXrefSeqDataJson> converted = convert(resultList);
			SimpleResponse response = createResponse(converted);
			setOutput(response);
			
		}

		private List<OverallXrefSeqDataJson> convert(List<OverallXrefSeqData> results) {
			List<OverallXrefSeqDataJson> output = new ArrayList<>();
			for(OverallXrefSeqData overallSeqData : results){
				output.add(new OverallXrefSeqDataJson(overallSeqData));
			}
			
			return output;
		}

		private SimpleResponse createResponse(List<OverallXrefSeqDataJson> results) {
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
