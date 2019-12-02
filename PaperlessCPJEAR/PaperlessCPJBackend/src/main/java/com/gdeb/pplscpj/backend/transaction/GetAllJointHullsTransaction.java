package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.MmapJointHullJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.MmapJointHull;
import com.gdeb.pplscpj.util.SQLpplscpj;

public class GetAllJointHullsTransaction extends Transaction{

	private String output;
	
	String getNextState = SQLpplscpj.GET_ALL_JOINT_HULLS.getSql();
	
	public GetAllJointHullsTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		//Query query = em.createNativeQuery(getNextState);
		
		Query query = em.createQuery("Select a from MmapJointHull a");
		
		List<MmapJointHull> resultList = query.getResultList();
		List<MmapJointHullJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<MmapJointHullJson> convert(List<MmapJointHull> results) {
		List<MmapJointHullJson> output = new ArrayList<>();
		for(MmapJointHull jointhull : results){
			output.add(new MmapJointHullJson(jointhull));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<MmapJointHullJson> results) {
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
