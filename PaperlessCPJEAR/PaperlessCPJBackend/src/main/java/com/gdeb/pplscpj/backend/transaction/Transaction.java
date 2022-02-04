package com.gdeb.pplscpj.backend.transaction;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.google.gson.Gson;
import com.google.gson.JsonElement;


public abstract class Transaction {
	protected static String GENERIC_FAILURE = "Unable to process your request.";
	protected static String GENERIC_SUCCESS = "Transaction completed successfully.";
	protected static String GENERIC_SUCCESS_JSON = Chason.toString(new SimpleResponse(true,GENERIC_SUCCESS,null).generateJson());
	protected static String GENERIC_FAILURE_JSON = Chason.toString(new SimpleResponse(false,GENERIC_FAILURE,null).generateJson());
	
	protected EntityManager em;
	protected SessionContext sc;
	protected String response = GENERIC_SUCCESS;
	protected Gson gson = Chason.getGson();
	protected String callingUser;

//	private static final org.apache.logging.log4j.Logger logger = org.apache.logging.log4j.LogManager.getLogger();
	
	public Transaction(EntityManager em, SessionContext sc){
		this.em = em;
		this.sc = sc;
		this.callingUser = sc.getCallerPrincipal().getName();
		
	}
	
	public abstract void execute();
	
	public String getResponse(){
		return response;
	}

	public abstract String getOutput();
	
	protected JsonElement toJson(byte[] body){
		try{
			return gson.fromJson(new String(body, "UTF-8"), JsonElement.class);
		} catch (Throwable e){
			throw new BadRequestException("Form provided was poorly formatted.");
		}
	}
	
	public void setRollback(){
		sc.setRollbackOnly();
	}
}
