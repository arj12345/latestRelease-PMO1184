package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.UsefulInfoJson;
import com.gdeb.pplscpj.db.model.UsefulInfo;

public class GetUsefulInfoByJointHullTransaction extends Transaction {

	private String output;
	private String joint;
	private String hull;

	private final String QUERY = "SELECT A FROM UsefulInfo A WHERE UPPER(A.acronym) = :arg1 and UPPER(A.details) = :arg2";

	public GetUsefulInfoByJointHullTransaction(EntityManager em, SessionContext sc, String joint, String hull) {
		super(em, sc);
		this.joint = joint;
		this.hull = hull;
	}

	@Override
	public void execute() {

		Query query = em.createQuery(QUERY);
		
		query.setParameter("arg1", joint.toUpperCase());
		query.setParameter("arg2", hull.toUpperCase());

		List<UsefulInfo> resultList = query.getResultList();
		List<UsefulInfoJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);

	}

	private List<UsefulInfoJson> convert(List<UsefulInfo> results) {
		List<UsefulInfoJson> output = new ArrayList<>();
		for (UsefulInfo signature : results) {
			output.add(new UsefulInfoJson(signature));
		}

		return output;
	}

	private SimpleResponse createResponse(List<UsefulInfoJson> results) {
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
