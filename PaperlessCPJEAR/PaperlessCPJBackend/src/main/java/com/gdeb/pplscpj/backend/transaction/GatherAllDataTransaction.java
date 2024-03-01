package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.CommentJson;
import com.gdeb.pplscpj.backend.json.GatherAllDataJson;
import com.gdeb.pplscpj.backend.json.OverallDataJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.RoutingsSummaryJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Comment;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonElement;

public class GatherAllDataTransaction extends Transaction {

	private String output;
	private String xrefId;
	private String xrefSeq;
	private String processType;

	public GatherAllDataTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String processType) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
	}

	@Override
	public void execute() {
		
		Query commentQuery = em.createQuery("Select a from Comment a where a.id.xrefId = :arg1 order by a.id.createdTime");
		Query overallDataQuery = em.createQuery("Select a from OverallData a where a.xrefId = :arg1");
		Query signatureQuery = em.createQuery("Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 order by a.dateTime");
		
		/*
		 * CGOLDM-2028 P1 Special grouping for WELD INT OR FINAL, INT LAYER INSPECTION,
		 * and INT KICK REWORK. Routings Summary table does not have more than one
		 * displyOrder field so we need to join with Routing table to get the 1st and
		 * 2nd (subroute) ordering
		 */
		Query routingsSummaryQuery = em.createQuery(
				"Select a from RoutingsSummary a, Routing b where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = b.id.routingType and a.id.processType = b.id.processType order by a.displayOrder, b.routingOrderSecondary ASC");
		
		Query routingTableQuery = em.createQuery("Select a from Routing a where a.id.processType = :arg1 order by a.routingOrder ASC");

		commentQuery.setParameter("arg1", xrefId);
		overallDataQuery.setParameter("arg1", xrefId);
		routingsSummaryQuery.setParameter("arg1", xrefId);
		routingsSummaryQuery.setParameter("arg2", xrefSeq);
		routingsSummaryQuery.setParameter("arg3", processType);
		signatureQuery.setParameter("arg1", xrefId);
		signatureQuery.setParameter("arg2", xrefSeq);
		routingTableQuery.setParameter("arg1", processType);

		List<Comment> commentResultList = commentQuery.getResultList();
		List<OverallData> overallDataResultList = overallDataQuery.getResultList();
		List<RoutingsSummary> routingsSummaryResultList = routingsSummaryQuery.getResultList();
		List<RoutingSignature> signatureResultList = signatureQuery.getResultList();
		List<Routing> routingResultList = routingTableQuery.getResultList();

		// CGOLDM-2028 Updated for P1 NN. This filter was originally put in only for
		// POLY xref types to ignore special PLY LAYER, PLY CHECK routings
		if (processType.equals("POLY")) {
			filterOutPolyRoutingsSummary(routingResultList, routingsSummaryResultList);
		}

		GatherAllDataJson converted = convert(commentResultList, overallDataResultList, routingsSummaryResultList,
				signatureResultList);
		SimpleResponse response = createResponse(converted);
		setOutput(response);

	}

	/* Code originally created for POLY special case where PLY CHECK routing was filtered out from Routings Summary list returned for UI display.  */
	private void filterOutPolyRoutingsSummary(List<Routing> routingResultList, List<RoutingsSummary> routingsSummaryResultList) {

		List<String> routingsToFilterOutOfSummary = new ArrayList<>(); // filterRoutingsFromSummary(routingResultList)
		List<RoutingsSummary> routingsToRemove = new ArrayList<>();

		for (Routing routing : routingResultList) {
			if (routing.getRoutingOrderSecondary() != null && routing.getRoutingOrderSecondary().intValue() != 1) {
				routingsToFilterOutOfSummary.add(routing.getId().getRoutingType());
			}
		}

		for (RoutingsSummary routingSummaryRecord : routingsSummaryResultList) {
			if (routingsToFilterOutOfSummary.contains(routingSummaryRecord.getId().getRoutingType())) {
				routingsToRemove.add(routingSummaryRecord);
			}
		}

		System.out.println("Removing from Routings Summary: " + routingsToRemove);
		routingsSummaryResultList.removeAll(routingsToRemove);
	}

	private GatherAllDataJson convert(List<Comment> comments, List<OverallData> overallData,
			List<RoutingsSummary> routingsSummary, List<RoutingSignature> signatures) {
		List<CommentJson> commentJsonList = new ArrayList<>();
		for (Comment comment : comments) {
			commentJsonList.add(new CommentJson(comment));
		}

		List<OverallDataJson> overallDataJsonList = new ArrayList<>();
		for (OverallData data : overallData) {
			overallDataJsonList.add(new OverallDataJson(data));
		}

		List<RoutingsSummaryJson> routingsSummaryJsonList = new ArrayList<>();
		for (RoutingsSummary summary : routingsSummary) {
			routingsSummaryJsonList.add(new RoutingsSummaryJson(summary));
		}

		List<RoutingSignatureJson> signatureJsonList = new ArrayList<>();
		for (RoutingSignature signature : signatures) {
			signatureJsonList.add(new RoutingSignatureJson(signature));
		}

		return new GatherAllDataJson(commentJsonList, overallDataJsonList, routingsSummaryJsonList, signatureJsonList);
	}

	private SimpleResponse createResponse(GatherAllDataJson results) {
		//Gson gsonB = new GsonBuilder().setDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'").create();

		//String json = gsonB.toJson(results, GatherAllDataJson.class);

		//JsonElement jsonE = gsonB.fromJson(json, JsonElement.class);
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
//		System.out.println("RESPONSE TEST ");
//		System.out.println(response.generateJson());

		output = Chason.toString(response.generateJson());
		;
	}

	@Override
	public String getOutput() {
		return output;
	}

}
