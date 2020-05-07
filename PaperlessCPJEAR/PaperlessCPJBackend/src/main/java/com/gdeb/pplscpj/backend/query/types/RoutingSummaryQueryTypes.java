package com.gdeb.pplscpj.backend.query.types;

public enum RoutingSummaryQueryTypes {

	ROUTINGS_SUMMARY_QUERY("Select a from RoutingsSummary a where a.xrefID = :arg1 and a.xrefSequence = :arg2 order by a.creationDate"),
	CURRENT_ROUTING_QUERY("Select a from RoutingsSummary a where a.xrefID = :arg1 and a.xrefSequence = :arg2 and a.currentRouting = 'Y' order by a.creationDate");

	private String sql;

	RoutingSummaryQueryTypes(String sql) {
		this.sql = sql;
	}

	public String getSQL() {
		return sql;
	}

}
