package com.gdeb.pplscpj.backend.preferences;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.pplscpj.backend.transaction.Transaction;
import com.gdeb.pplscpj.db.model.Preference;




public abstract class PreferenceTransaction extends Transaction {

	public PreferenceTransaction(EntityManager em, SessionContext sc) {
		super(em, sc);
	}
	
	/**
	 * Retrieve the preferences for the calling user. Should the calling user not have preferences already, this will create a new record stub and return it.
	 * @return The preference object for the calling user.
	 */
	protected Preference getPreference() {
		Preference pref = em.find(Preference.class, sc.getCallerPrincipal().getName());
		if(pref == null) {
			pref = new Preference();
			pref.setUsername(sc.getCallerPrincipal().getName());
			em.persist(pref);
		}
		return pref;
	}
}
