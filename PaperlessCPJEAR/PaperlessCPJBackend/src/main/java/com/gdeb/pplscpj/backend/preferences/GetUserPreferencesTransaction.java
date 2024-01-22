package com.gdeb.pplscpj.backend.preferences;

import java.nio.charset.StandardCharsets;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.pplscpj.db.model.Preference;




public class GetUserPreferencesTransaction extends PreferenceTransaction {

	private String output;
	
	public GetUserPreferencesTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		Preference pref = super.getPreference();
		
		output = (pref.getContent() != null) ? new String(pref.getContent(), StandardCharsets.UTF_8) : null;
	}

	@Override
	public String getOutput() {
		return output;
	}
}
