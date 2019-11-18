package com.gdeb.pplscpj.util;

public enum SQLpplscpj {
	GET_NEXT_STATE("SELECT NEW_STATE FROM STATE_TRANSITION WHERE INITIAL_STATE = ? AND TRANSITION = ?");
	
	private final String sql;

	private SQLpplscpj(String sql){
		this.sql = sql;
	}

	/**
	 * @return the sqlStatement
	 */
	public String getSql() {
		return sql;
	}

}
