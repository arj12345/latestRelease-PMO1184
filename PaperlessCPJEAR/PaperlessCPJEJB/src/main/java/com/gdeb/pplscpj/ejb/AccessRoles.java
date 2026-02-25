package com.gdeb.pplscpj.ejb;

import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.util.ArrayList;
import java.util.List;

public class AccessRoles {

	private List<String> _roles;

	public AccessRoles(List<String> usersRoles) {
		_roles = usersRoles;
	}

	public boolean isAPPLSCPJUser() {
		return inTheGroup(EDT_VIEWONLY);
	}


	private boolean inTheGroup(String role) {
		if (_roles == null || _roles.isEmpty()) {
			return false;
		}
		return _roles.contains(role);
	}

	public final static String EDT_VIEWONLY = "eDT_ViewOnly";
	public final static String CPJ_AU = "CPJAU";
	public final static String CPJAU_P2 = "CPJAU_P2";
	public final static String CPJAUQA = "CPJAUQA";
	public final static String CPJCC = "CPJCC";
	public final static String CPJCC_P2 = "CPJCC_P2";
	public final static String CPJCCQA = "CPJCCQA";
	public final static String CPJFIT = "CPJFit";
	public final static String CPJFITNAV = "CPJFITNAV";
	public final static String CPJGRADEA = "CPJGRADEA";
	public final static String CPJISSUE = "CPJIssue";
	public final static String CPJSUPER = "CPJSuper";
	public final static String CPJSUPER_P2 = "CPJSuper_P2";
	public final static String CPJVT = "CPJVT";
	public final static String CPJWELDER = "CPJWelder";
	public final static String NQCE_REVIEW = "NQCE_Review";
	public final static String POLY_SUPERADMIN = "POLY_SuperAdmin";
	public final static String POLY_SUPERVISOR = "POLY_Supervisor";
	public final static String POLY_INSTALL = "POLY_Install";
	public final static String POLY_INSPNQCI = "POLY_InspNQCI";
	public final static String LEAD_SHIELDING = "LEAD_Shielding";
	public final static String LEAD_SUPERADMIN = "LEAD_SuperAdmin";
	public final static String LEAD_SUPERVISOR = "LEAD_Supervisor";
	public final static String LEAD_ROASSIGN = "LEAD_ROAssign";
	public final static String LEAD_LEADTRADE = "LEAD_LeadTrade";
	public final static String LEAD_INSPNQCI = "LEAD_InspNQCI";
	public final static String FLEXHOSE_NONWELD = "EBEWPMechanicSign";  //PMO-798 - FLEXHOSE
	public final static String FLEXHOSE_NONWELD_INSP = "EBERSNonWeldInsp"; //PMO-798 - FLEXHOSE
	public final static String FLEXHOSE_REVIEW = "EBERSQAReview";
	public final static String CPJ_PPLS_OWNER = "CPJ_PPLS_Owner";
	public final static String CPJEU_P2 = "CPJEU_P2";
	public final static String CPJPREV_P2 = "CPJPrev_P2";
	public final static String CPJISSUE_P2 = "CPJIssue_P2";
	public final static String CPJFIT_P2 = "CPJFit_P2";
	public final static String CPJVT_P2 = "CPJVT_P2";
	public final static String CPJW_ENG = "CPJW_ENG";
	public final static String CPJWELDER_P2 = "CPJWelder_P2";
	public final static String CPJSUPERVISOR_P2 = "CPJSupervisor_P2";
	



	private static List<String> _allRoles = new ArrayList<String>();
	
	public static List<String> getAllRoles() {
		if (_allRoles.isEmpty()) {
			for (Field field : AccessRoles.class.getDeclaredFields()) {
				if (!String.class.isAssignableFrom(field.getType())) {
					continue;
				}

				if (Modifier.isFinal(field.getModifiers())
						&& Modifier.isStatic(field.getModifiers())) {
					try {
						String role = (String) field.get(null);

						if (!_allRoles.contains(role)) {
							_allRoles.add(role);
						}
					} catch (IllegalArgumentException
							| IllegalAccessException e) {
						// TODO Auto-generated catch block
						e.printStackTrace();
					} catch (Throwable t) {
						t.printStackTrace();
					}
				}
			}
		}

		return _allRoles;
	}
	

}
