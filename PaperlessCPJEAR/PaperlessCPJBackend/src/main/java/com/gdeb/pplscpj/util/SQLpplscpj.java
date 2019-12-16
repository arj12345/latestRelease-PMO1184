package com.gdeb.pplscpj.util;

public enum SQLpplscpj {
	GET_NEXT_STATE("SELECT NEW_STATE FROM STATE_TRANSITION WHERE INITIAL_STATE = ? AND TRANSITION = ?"),
	
	GET_ALL_JOINT_HULLS("SELECT * FROM MMP.MMAP_JOINT_HULLS"),
	
	GET_ALL_JIT_ORDER_STATUS("SELECT * FROM MMP.JIT_ORDER_STATUS");
	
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
