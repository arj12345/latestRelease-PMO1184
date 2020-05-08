package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.OverallDataJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.OverallData;

public class GetOverallDataForXrefTransaction extends Transaction{

	    private String output;
	    private String xrefId;
		
		public GetOverallDataForXrefTransaction(EntityManager em, SessionContext sc, String xrefId) {
			super(em, sc);
			this.xrefId = xrefId;
		}

		@Override
		public void execute() {
			
			Query query = em.createQuery("Select a from OverallData a where a.xrefId = :arg1");
			
			query.setParameter("arg1", xrefId);
			
			List<OverallData> resultList = query.getResultList();
			List<OverallDataJson> converted = convert(resultList);
			SimpleResponse response = createResponse(converted);
			setOutput(response);
			
		}

		private List<OverallDataJson> convert(List<OverallData> results) {
			List<OverallDataJson> output = new ArrayList<>();
			for(OverallData overallData : results){
				output.add(new OverallDataJson(overallData));
			}
			
			return output;
		}

		private SimpleResponse createResponse(List<OverallDataJson> results) {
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
