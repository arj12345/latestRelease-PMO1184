package com.gdeb.pplscpj.backend.query.types;

public enum RoutingSummaryQueryTypes {

	ROUTINGS_SUMMARY_QUERY("Select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 order by a.displayOrder ASC"),
	CURRENT_ROUTING_QUERY("Select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.currentRouting = 'Y' order by a.displayOrder ASC");

	private String sql;

	RoutingSummaryQueryTypes(String sql) {
		this.sql = sql;
	}

	public String getSQL() {
		return sql;
	}

}
