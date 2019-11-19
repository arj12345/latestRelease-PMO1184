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

	public boolean isAMMAPUser() {
		return inTheGroup(PPLSCPJ_USER);
	}


	private boolean inTheGroup(String role) {
		if (_roles == null || _roles.isEmpty()) {
			return false;
		}
		return _roles.contains(role);
	}

	public final static String PPLSCPJ_USER = "eDT_ViewOnly";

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
