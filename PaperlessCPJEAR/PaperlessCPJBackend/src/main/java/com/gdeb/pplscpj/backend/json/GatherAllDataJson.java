package com.gdeb.pplscpj.backend.json;

import java.util.List;

public class GatherAllDataJson {

	List<CommentJson> comments;
	List<OverallDataJson> overallData;
	List<RoutingsSummaryJson> routingsSummary;
	List<RoutingSignatureJson> signatures;
	
	public GatherAllDataJson(List<CommentJson> comments, List<OverallDataJson> overallData, List<RoutingsSummaryJson> routingsSummary, List<RoutingSignatureJson> signatures) {
		this.comments = comments;
		this.overallData = overallData;
		this.routingsSummary = routingsSummary;
		this.signatures = signatures;
	}
}
