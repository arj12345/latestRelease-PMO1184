package com.gdeb.pplscpj.backend.preferences;
import java.nio.charset.StandardCharsets;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.pplscpj.db.model.Preference;


public class SaveUserPreferencesTransaction extends PreferenceTransaction {

	private byte[] prefContent;
	private byte[] output;
	
	public SaveUserPreferencesTransaction(EntityManager em, SessionContext sc, byte[] body) {
		super(em, sc);
		this.prefContent = body;
	}

	@Override
	public void execute() {
		Preference preference = super.getPreference();
		preference.setContent(prefContent);
		em.merge(preference);
		output = preference.getContent();
	}

	@Override
	public String getOutput() {
		return (output != null) ? new String(output, StandardCharsets.UTF_8) : null;
	}
}
