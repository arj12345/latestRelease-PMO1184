package com.gdeb.pplscpj.ejb;

import javax.ejb.Local;
import javax.ws.rs.core.Response;

@Local
public interface PPLSCPJLocal {

	Response getNextState(String currentState, String transition);
	
	Response getAllJointHulls();
	
	Response getAllOrderStatus();
	
	Response getSignatures(String xref, String sequence);
	
	Response getCommentsForXref(String xref);
	
	Response getRoutings();
	
	Response getRoutingsSummary(String xref, String sequence);
	
	Response getCurrentRouting(String xref, String sequence);
	
	Response getOverallDataForXref(String xref);
	
	Response gatherAllData(String xref, String sequence);
	
	Response getOqe(String processType, String routing);
	
    Response insertRouting(byte[] body);
    
	Response insertComment(String xref, byte[] body);
	
	Response insertRoutingSummary(String xref, byte[] body);
    
    Response executeSign(byte[] body);

}
