package com.gdeb.pplscpj.backend.transaction;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.ErrorCodesJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.UsefulInfoJson;
import com.gdeb.pplscpj.db.model.ErrorCodes;
import com.gdeb.pplscpj.db.model.UsefulInfo;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import java.util.ArrayList;
import java.util.List;

public class GetErrorCodeTransaction extends Transaction {

	private String output;
	private String errorId;

	private final String QUERY = "SELECT A FROM ErrorCodes A WHERE A.code = :arg1";
//	private final String QUERY = "SELECT A FROM ErrorCodes A";

	public GetErrorCodeTransaction(EntityManager em, SessionContext sc, String errorId) {
		super(em, sc);
		this.errorId = errorId;
	}

	@Override
	public void execute() {

		Query query = em.createQuery(QUERY);
		
		query.setParameter("arg1", errorId);

		List<ErrorCodes> resultList = query.getResultList();
		List<ErrorCodesJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);

	}

	private List<ErrorCodesJson> convert(List<ErrorCodes> results) {
		List<ErrorCodesJson> output = new ArrayList<>();
		for (ErrorCodes errorCodes : results) {
			output.add(new ErrorCodesJson(errorCodes));
		}

		return output;
	}

	private SimpleResponse createResponse(List<ErrorCodesJson> results) {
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
