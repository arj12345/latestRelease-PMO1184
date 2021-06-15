package com.gdeb.pplscpj.backend.transaction;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.config.CPJProperties;
import com.gdeb.pplscpj.config.SystemCheck;

public class InitializeCPJ extends Transaction {

	private String output;

	public InitializeCPJ(EntityManager em, SessionContext sc) {
		super(em, sc);

	}

	@Override
	public void execute() {

		CPJProperties.loadPropertiesFile();
		
		String allSystemCheckValues = SystemCheck.getSystemProps();

//		System.out.println("Paperless User: " + CPJProperties.getUser());
//		System.out.println("Paperless Password: " + CPJProperties.getPw());

//		SimpleResponse response = new SimpleResponse(true, "CPJ Properties File Loaded Successfully.");

		SimpleResponse response = new SimpleResponse(true, "CPJ Properties File Loaded Successfully.  **** BEGIN ****  " + allSystemCheckValues);
		
		if(CPJProperties.getUser() == null || CPJProperties.getPw() == null) {
			response = new SimpleResponse(false, "CPJ Properties Failed to Load");
		}
		
		setOutput(response);

	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}

}
