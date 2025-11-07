package com.gdeb.pplscpj.backend.preferences;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.pplscpj.db.model.Preference;



public class DeleteUserPreferencesTransaction extends PreferenceTransaction{

	public DeleteUserPreferencesTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
	}

	@Override
	public void execute() {
		/*
		 * When "deleting" user preferences, we don't actually want to remove the db entry. 
		 * We simply want to delete the stored preference data such that the user has no preferences.
		 */
		Preference pref = super.getPreference();
		pref.setContent(null);
		em.merge(pref);
	}

	@Override
	public String getOutput() {
		return GENERIC_SUCCESS_JSON;
	}

}
