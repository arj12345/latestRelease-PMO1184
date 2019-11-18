package com.gdeb.pplscpj.ejb;

import javax.ws.rs.core.Response;

public interface PPLSCPJLocal {

	Response getNextState(String currentState, String transition);
	
}
