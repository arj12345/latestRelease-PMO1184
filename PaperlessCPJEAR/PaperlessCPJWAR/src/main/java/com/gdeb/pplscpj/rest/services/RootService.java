package com.gdeb.pplscpj.rest.services;

import javax.annotation.PostConstruct;
import javax.ejb.EJB;
import javax.naming.InitialContext;
import javax.naming.NamingException;
import javax.ws.rs.POST;
import javax.ws.rs.Path;
import javax.ws.rs.Produces;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.SecurityContext;
import javax.xml.ws.Response;

import com.gdeb.pplscpj.ejb.PPLSCPJLocal;
import com.gdeb.pplscpj.rest.app.PPLSCPJApplication;

//@Path("/")
public class RootService {
//
	
	
	
	
	public static final String GET_NEXT_STATE = "getNextState";

	@EJB
	PPLSCPJLocal resource;
	@Context
	private SecurityContext securityContext;

	@PostConstruct
	public void grabBean() {
		try {
			InitialContext ctx = new InitialContext();
			String lookupName = PPLSCPJApplication.PPLSCPJ_EJB_JNDI;
			resource = (PPLSCPJLocal) ctx.lookup(lookupName);
		} catch (NamingException e) {
			e.printStackTrace();
		}
	}
	
	//OLPB
	@POST
	@Path(GET_NEXT_STATE)
	@Produces("application/json")
	public Response getNextState(){
		//return call(resource, "getNextState");
		return null;
	}
}

