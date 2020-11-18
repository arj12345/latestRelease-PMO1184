package com.gdeb.pplscpj.backend.transaction;

import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOqe;

public class GetCurrentWeldLayerTransaction extends Transaction {

	private final String AUE_PENDING_KICKS_QUERY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'WELD INT OR FINAL' and a.signType = 'K' and a.pending = 'P' and a.kicked is NULL order by a.id desc";

	private final String SIGNATURES_QUERY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'WELD INT OR FINAL' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String OQE_QUERY = "SELECT a from SignatureOqe a where  a.id.signatureId = :arg1 and (a.id.name = 'WELD_LAYER' or a.id.name = 'WELDER_COUNT')";
	private String output;
	private String xrefId;
	private String xrefSeq;

	public GetCurrentWeldLayerTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;

	}

	@Override
	public void execute() {
		String layer = "1";

		Query queryAUE_PendingKicks = em.createQuery(AUE_PENDING_KICKS_QUERY);

		Query query = em.createQuery(SIGNATURES_QUERY);

		queryAUE_PendingKicks.setParameter("arg1", xrefId);
		queryAUE_PendingKicks.setParameter("arg2", xrefSeq);

		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);

		List<RoutingSignature> resultListPendingKicks = queryAUE_PendingKicks.getResultList();

		System.out.println("Pending Kicks Size " + resultListPendingKicks.size());

		List<RoutingSignature> resultList = query.getResultList();

		// If we have any AUE Pending Kicks then the current weld layer should be
		// calculated by getting the first or lowest layer number for these Pending
		// Kicked Signs.
		if (resultListPendingKicks.size() > 0) {
			layer = computePendingKicksLayer(resultListPendingKicks);
		} else if (resultList.size() > 0) {
			layer = computeLayer(resultList);
		}

		SimpleResponse response = createResponse(layer);

		setOutput(response);

	}

	// Given a list of Pending Kick Sign records for the WELD INT OR FINAL routing
	// we want to return the lowest layer number for all these records. This will
	// match with the corrective sign layer number
	// that will be needed.
	private String computePendingKicksLayer(List<RoutingSignature> resultListPendingKicks) {
		String lowestLayer = "1000";

		// for each signature record, we need to query the oqe table to get its
		// corresponding WELD_LAYER and WELDER_COUNT oqes (based on signatureId)
		for (RoutingSignature result : resultListPendingKicks) {
			long signatureId = result.getId();
			
			System.out.println("Signature ID of Pending Kick " + signatureId);
			
			Query query = em.createQuery(OQE_QUERY);
			query.setParameter("arg1", signatureId);
			List<SignatureOqe> resultListOqe = query.getResultList();
			String layer = "";

			for (SignatureOqe oqe : resultListOqe) {
				if (oqe.getId().getName() != null && oqe.getId().getName().trim().equals("WELD_LAYER")) {
					layer = oqe.getValue();
					System.out.println("Name " + oqe.getId().getName() + " Layer " + layer);

				}
			}

				// Since the table is ordered descending, we are looping through the most recent
				// signs first
				// which means the layer from the most recent sign will usually be our highest
				// layer. However,
				// kicks and admin updates could potential mean our most recent sign isnt the
				// highest layer,
				// for this reason, we will check each time to make sure we are truly checking
				// the highest layer
				if (layer != null && Integer.parseInt(layer) < Integer.parseInt(lowestLayer)) {
					lowestLayer = layer;
				}

			}

		return lowestLayer;
	}

	private String computeLayer(List<RoutingSignature> resultList) {
		String highestLayer = "0";
		String targetWelderCount = "";
		Integer signsForCurrentLayer = 0;
		boolean layerComplete = false;

		// for each signature record, we need to query the oqe table to get its
		// corresponding WELD_LAYER and WELDER_COUNT oqes (based on signatureId)
		for (RoutingSignature result : resultList) {
			long signatureId = result.getId();
			Query query = em.createQuery(OQE_QUERY);
			query.setParameter("arg1", signatureId);
			List<SignatureOqe> resultListOqe = query.getResultList();
			String weldCount = "";
			String layer = "";

			for (SignatureOqe oqe : resultListOqe) {
				if (oqe.getId().getName() != null && oqe.getId().getName().trim().equals("WELDER_COUNT")) {
					weldCount = oqe.getValue();
				} else if (oqe.getId().getName() != null && oqe.getId().getName().trim().equals("WELD_LAYER")) {
					layer = oqe.getValue();
				}
			}

			// Since the table is ordered descending, we are looping through the most recent
			// signs first
			// which means the layer from the most recent sign will usually be our highest
			// layer. However,
			// kicks and admin updates could potential mean our most recent sign isnt the
			// highest layer,
			// for this reason, we will check each time to make sure we are truly checking
			// the highest layer
			if (layer != null && Integer.parseInt(layer) > Integer.parseInt(highestLayer)) {
				highestLayer = layer;
				targetWelderCount = weldCount;
				signsForCurrentLayer = 1;
			} else if (highestLayer.equals(layer)) {
				signsForCurrentLayer++;
			}

		}

		if (Integer.parseInt(targetWelderCount) == signsForCurrentLayer) {
			layerComplete = true;
		}

		if (layerComplete == true) {
			Integer nextLayer = Integer.parseInt(highestLayer) + 1;

			return nextLayer.toString();
		} else {
			return highestLayer;
		}
	}

	private SimpleResponse createResponse(String results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}

}
