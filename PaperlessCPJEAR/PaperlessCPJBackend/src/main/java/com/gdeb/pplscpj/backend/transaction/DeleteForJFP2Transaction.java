package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.WebApplicationException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.RoutingsSummary;

public class DeleteForJFP2Transaction extends Transaction{
	private String output;
	private String xref;
	private String xrefSeq;

	public DeleteForJFP2Transaction(EntityManager em, SessionContext sc, String xref, String xrefSeq) {
		super(em, sc);
		this.xref = xref;
		this.xrefSeq = xrefSeq;
	}

	@Override
	public void execute() {

		int deleteCount = 0;
		
		if(xref!=null) {
			xref = xref.trim();
		}
		if(xrefSeq!=null) {
			xrefSeq = xrefSeq.trim();
		}
		
		try {
		
		Query overallSeqQuery = em.createQuery("Select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		overallSeqQuery.setParameter("arg1", xref);
		overallSeqQuery.setParameter("arg2", xrefSeq);

		List<OverallXrefSeqData> overallSeqResultList = overallSeqQuery.getResultList();

		for(OverallXrefSeqData overallSeqRecord: overallSeqResultList) {
			em.remove(overallSeqRecord);
			deleteCount++;
		}
		
		Query overallDataquery = em.createQuery("Select a from OverallData a where a.xrefId = :arg1");
		
		overallDataquery.setParameter("arg1", xref);
		
		List<OverallData> overallDataResultList = overallDataquery.getResultList();

		for(OverallData overallDataRecord: overallDataResultList) {
			em.remove(overallDataRecord);
			deleteCount++;
		}
		
		Query routingsSummaryQuery = em.createQuery("Select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		routingsSummaryQuery.setParameter("arg1", xref);
		routingsSummaryQuery.setParameter("arg2", xrefSeq);

		List<RoutingsSummary> routingsSummaryResultList = routingsSummaryQuery.getResultList();

		for(RoutingsSummary routingsSummaryRecord: routingsSummaryResultList) {
			em.remove(routingsSummaryRecord);
			deleteCount++;
		}
		
		} catch (Throwable e) {
			throw new WebApplicationException("An error occurred attempting to delete records.");
		}
		
		String responseString = "Operation completed successfully, " + String.valueOf(deleteCount) + " records deleted.";
		
		SimpleResponse response = createResponse(responseString);
		setOutput(response);

	}


	private SimpleResponse createResponse(String result) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(result));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}
}
