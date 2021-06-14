package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.CommentJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.config.CPJProperties;
import com.gdeb.pplscpj.db.model.Comment;

public class GetCommentsForXrefTransaction extends Transaction{
    private String output;
    private String xrefId;
	
	public GetCommentsForXrefTransaction(EntityManager em, SessionContext sc, String xrefId) {
		super(em, sc);
		this.xrefId = xrefId;
		
		System.out.println("Paperless User: " + CPJProperties.getUser());
		System.out.println("Paperless Password: " + CPJProperties.getPw());
	}

	@Override
	public void execute() {
		
		Query query = em.createQuery("Select a from Comment a where a.id.xrefId = :arg1 order by a.id.createdTime");
		
		query.setParameter("arg1", xrefId);
		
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
