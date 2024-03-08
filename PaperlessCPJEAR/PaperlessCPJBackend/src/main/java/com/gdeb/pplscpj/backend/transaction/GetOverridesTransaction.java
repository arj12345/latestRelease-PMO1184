package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.OverridesJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Overrides;

public class GetOverridesTransaction extends Transaction{
	
	private final String OVERRIDES_QUERY = "Select a from Overrides a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 order by a.active DESC, a.enabledTime DESC";
	private String xrefId;
	private String xrefSeq;
	private String processType;
	private String output;
		
	public GetOverridesTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String processType) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery(OVERRIDES_QUERY);
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);
		query.setParameter("arg3", processType);
		
		List<Overrides> resultList = query.getResultList();
		
		List<OverridesJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<OverridesJson> convert(List<Overrides> results) {
		List<OverridesJson> output = new ArrayList<>();
		for(Overrides override : results){
			output.add(new OverridesJson(override));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<OverridesJson> results) {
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
