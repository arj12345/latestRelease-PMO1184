package com.gdeb.pplscpj.backend.transaction;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.IsXrefUpToDateRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.PaperlessUtils;

public class IsXrefUpToDateTransaction extends Transaction{

	private byte[] content;
	private String output;
	
	public IsXrefUpToDateTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {
		IsXrefUpToDateRequestJson json = null;

		try {
			json = gson.fromJson(toJson(content), IsXrefUpToDateRequestJson.class);
		} catch (Throwable e) {
		}
		if (json == null) {
			throw new BadRequestException("Form provided was improperly formatted.");
		}
		
		String xref = json.getXref();
		String lastModified = json.getLastModified();
		
		boolean isXrefUpToDate = PaperlessUtils.isXrefUpToDate(em, xref, lastModified);
		
		if(!isXrefUpToDate) {
			setOutput(createResponse("N")); //if xref is out of date, return N
		}
		else {
			setOutput(createResponse("Y")); //if xref is up to date, return Y
		}
	}

	private SimpleResponse createResponse(String results) {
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
