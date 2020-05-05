package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.CommentJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Comment;

public class GetCommentsForXrefTransaction extends Transaction{
    private String output;
    private String xref;
	
	public GetCommentsForXrefTransaction(EntityManager em, SessionContext sc, String xref) {
		super(em, sc);
		this.xref = xref;
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery("Select a from Comment a where a.id.xref = :arg1 order by a.id.dateTime");
		
		query.setParameter("arg1", xref);
		
		List<Comment> resultList = query.getResultList();
		List<CommentJson> converted = convert(resultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);
		
	}

	private List<CommentJson> convert(List<Comment> results) {
		List<CommentJson> output = new ArrayList<>();
		for(Comment comment : results){
			output.add(new CommentJson(comment));
		}
		
		return output;
	}

	private SimpleResponse createResponse(List<CommentJson> results) {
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
