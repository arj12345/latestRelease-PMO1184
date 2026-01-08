package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;

public class GetCurrentLayerTransaction extends Transaction {
	//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
	private final String AUE_PENDING_KICKS_QUERY_P2 = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'WELD INTERMEDIATE OR FINAL LAYER' and a.signType = 'K' and a.pending = 'P' and a.kicked is NULL order by a.id desc";

	private final String SIGNATURES_QUERY_P2 = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'WELD INTERMEDIATE OR FINAL LAYER' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String OQE_QUERY_P2 = "SELECT a from SignatureOQES a where  a.id.signatureId = :arg1 and (a.name = 'WELD_LAYER' or a.name = 'WELDER_COUNT')";
	
	private final String SIGNATURES_QUERY_PLY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and (a.routingType = 'PLY LAYER' or a.routingType = 'PLY CHECK') and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String AUE_PENDING_KICKS_QUERY_PLY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and (a.routingType = 'PLY LAYER' or a.routingType = 'PLY CHECK') and a.signType = 'K' and a.pending = 'P' and a.kicked is NULL order by a.id desc";

	private static final String INT_LAYER_INSPECTION = "INT LAYER INSPECTION";
	private static final String INT_KICK_REWORK = "INT KICK REWORK";
	
	private String output;
	private String xrefId;
	private String xrefSeq;
	private String processType;
	private String currentRouting;

	public GetCurrentLayerTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String processType, String currentRouting) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
		this.currentRouting = currentRouting;
	}

	@Override
	public void execute() {
		
		String layer = "";
				
		if(processType.equals("P2") || processType.equals("P1")) {
			// CGOLDM-2028 Updated for P1 NN.  These 2 routings for P1 are grouped with Weld Int or Final and layer logic needs to be different.  
			if(currentRouting.equals(INT_LAYER_INSPECTION) || currentRouting.equals(INT_KICK_REWORK)) {
				layer = calculateInspOrKickLayer();
			}
			else {
				layer = calculateWeldLayer();
			}
		}
		else if(processType.equals("POLY")) {
			layer = calculateLayerPLY();
		}

		SimpleResponse response = createResponse(layer);

		setOutput(response);

	}
	
	private String calculateWeldLayer() {
		
		String layer = "1";

		Query queryAUE_PendingKicks = em.createQuery(AUE_PENDING_KICKS_QUERY_P2);

		Query query = em.createQuery(SIGNATURES_QUERY_P2);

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
			layer = getLastWeldIntFinalLayer(resultList);
		}
		
		return layer;
	}
	
	// CGOLDM-2028 Updated for P1 NN.  These 2 routings for P1 are grouped with Weld Int or Final and layer logic needs to be different.  
	private String calculateInspOrKickLayer() {
		
		String layer = "1";
		
		Query queryAUE_PendingKicks = em.createQuery(AUE_PENDING_KICKS_QUERY_P2);
		
		Query query = em.createQuery(SIGNATURES_QUERY_P2);
		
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
			layer = getLastWeldIntFinalLayer(resultList);
		}
		
		return layer;
	}
	
	private String calculateLayerPLY() {
		String layer = "1";

		Query queryAUE_PendingKicks = em.createQuery(AUE_PENDING_KICKS_QUERY_PLY);

		Query query = em.createQuery(SIGNATURES_QUERY_PLY);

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
			layer = computePendingKicksLayerPLY(resultListPendingKicks);
		} else if (resultList.size() > 0) {
			layer = computeLayerPLY(resultList);
		}
		
		return layer;
	}
	
	private String computeLayerPLY(List<RoutingSignature> resultList) {
		Integer highestLayer = 0;

		for (RoutingSignature result : resultList) {

			BigDecimal layer = result.getSubRoute();
			Integer layerInt = null;
			
			if(layer != null) {
				layerInt = layer.intValue();
			}
			
			if (layerInt != null && layerInt > highestLayer) {
				highestLayer = layerInt;
			}
		}

		Integer nextLayer = highestLayer + 1;
		
		if(currentRouting.equals("PLY CHECK")){
			return highestLayer.toString();
		}
		else { // if ply check or any other routing
			return nextLayer.toString();
		}
	}
	
	private String computePendingKicksLayerPLY(List<RoutingSignature> resultListPendingKicks) {
		Integer lowestLayer = 1000;

		for (RoutingSignature result : resultListPendingKicks) {
			
			BigDecimal layer = result.getSubRoute();
			Integer layerInt = null;
			
			if(layer != null) {
				layerInt = layer.intValue();
			}


			if (layer != null && layerInt < lowestLayer) {
				lowestLayer = layerInt;
			}

		}

		return lowestLayer.toString();
	}

	// Given a list of Pending Kick Sign records for the WELD INT OR FINAL routing
	// we want to return the lowest layer number for all these records. This will
	// match with the corrective sign layer number
	// that will be needed.
	private String computePendingKicksLayer(List<RoutingSignature> resultListPendingKicks) {
		//This function is very similar to getLastWeldIntFinalLayer except we are getting the min instead of the max for the weld layer #. And we are checking on pending kick signs instead of regular sat signs or prevs
		//PMO-1184 Drop 3 this logic is being updated since we no longer will have a welder count OQE
		//Each layer will a have a final "S" sign that will signify a transition to a new layer
		//there can also be partial signatures on a layer but those will not transition you to the next
		
		//For example the signs could look like:
		//partial sign (is this final layer oqe = no) - LAYER 1
		//partial sign (is this final layer oqe = no) - LAYER 1
		//sat sign (is this final layer oqe = no) - LAYER 1 -> this sign signifies layer 1 is complete and we can move onto layer to since final layer oqe was no and there was a sat sign
		//partial sign (is this final layer oqe = yes) - LAYER 2
		//sat sign (is this final layer oqe = yes) - LAYER 2 -> this sign signifies layer 2 is complete and we would move on to the next routing (ex. FINAL LAYER VT) since final layer oqe was yes and there was a sat sign
		
		//With this simplified logic all we will need to do is get the highest subRoute field from our sat WELD INTERMEDIATE OR FINAL signatures, and the layer count will be that + 1
		
		//A clean way to get the max subroute from our list of valid Sign or Prev signatures for Weld Intermediate or Final
		//takes the resultlist and instead of looping through we use stream.map()
		//RoutingSignature::getSubRoute means we will be getting just the subRoute value off these objects, not comparing the entire thing
		//.max will find us the largest BigDecimal value in the stream using the compareTo() BigDecimal function
		//else it will set to 0 if no objects exist
		BigDecimal lowestLayerNum = resultListPendingKicks.stream().map(RoutingSignature::getSubRoute).min(BigDecimal::compareTo).orElse(BigDecimal.ZERO);
		
		Integer lowestLayer = lowestLayerNum.intValue();

		return lowestLayer.toString();
		
		
//		String lowestLayer = "1000";
//
//		// for each signature record, we need to query the oqe table to get its
//		// corresponding WELD_LAYER and WELDER_COUNT oqes (based on signatureId)
//		for (RoutingSignature result : resultListPendingKicks) {
//			long signatureId = result.getId();
//			
//			System.out.println("Signature ID of Pending Kick " + signatureId);
//			
//			Query query = em.createQuery(OQE_QUERY_P2);
//			query.setParameter("arg1", signatureId);
//			List<SignatureOQES> resultListOqe = query.getResultList();
//			String layer = "";
//
//			for (SignatureOQES oqe : resultListOqe) {
//				if (oqe.getName() != null && oqe.getName().trim().equals("WELD_LAYER")) {
//					layer = oqe.getValue();
//					System.out.println("Name " + oqe.getName() + " Layer " + layer);
//
//				}
//			}
//
//				// Since the table is ordered descending, we are looping through the most recent
//				// signs first
//				// which means the layer from the most recent sign will usually be our highest
//				// layer. However,
//				// kicks and admin updates could potential mean our most recent sign isnt the
//				// highest layer,
//				// for this reason, we will check each time to make sure we are truly checking
//				// the highest layer
//				if (layer != null && Integer.parseInt(layer) < Integer.parseInt(lowestLayer)) {
//					lowestLayer = layer;
//				}
//
//			}
//
//		return lowestLayer;
	}

	private String getLastWeldIntFinalLayer(List<RoutingSignature> resultList) {
		
		//PMO-1184 Drop 3 this logic is being updated since we no longer will have a welder count OQE
		//Each layer will a have a final "S" sign that will signify a transition to a new layer
		//there can also be partial signatures on a layer but those will not transition you to the next
		
		//For example the signs could look like:
		//partial sign (is this final layer oqe = no) - LAYER 1
		//partial sign (is this final layer oqe = no) - LAYER 1
		//sat sign (is this final layer oqe = no) - LAYER 1 -> this sign signifies layer 1 is complete and we can move onto layer to since final layer oqe was no and there was a sat sign
		//partial sign (is this final layer oqe = yes) - LAYER 2
		//sat sign (is this final layer oqe = yes) - LAYER 2 -> this sign signifies layer 2 is complete and we would move on to the next routing (ex. FINAL LAYER VT) since final layer oqe was yes and there was a sat sign
		
		//With this simplified logic all we will need to do is get the highest subRoute field from our sat WELD INTERMEDIATE OR FINAL signatures, and the layer count will be that + 1
		
		//A clean way to get the max subroute from our list of valid Sign or Prev signatures for Weld Intermediate or Final
		//takes the resultlist and instead of looping through we use stream.map()
		//RoutingSignature::getSubRoute means we will be getting just the subRoute value off these objects, not comparing the entire thing
		//.max will find us the largest BigDecimal value in the stream using the compareTo() BigDecimal function
		//else it will set to 0 if no objects exist
		BigDecimal highestLayerNum = resultList.stream().map(RoutingSignature::getSubRoute).max(BigDecimal::compareTo).orElse(BigDecimal.ZERO);
		
		Integer nextLayer = highestLayerNum.intValue() + 1;

		return nextLayer.toString();
		
//		String highestLayer = "0";
//		String targetWelderCount = "";
//		Integer signsForCurrentLayer = 0;
//		boolean layerComplete = false;
//
//		// for each signature record, we need to query the oqe table to get its
//		// corresponding WELD_LAYER and WELDER_COUNT oqes (based on signatureId)
//		for (RoutingSignature result : resultList) {
//			long signatureId = result.getId();
//			Query query = em.createQuery(OQE_QUERY_P2);
//			query.setParameter("arg1", signatureId);
//			List<SignatureOQES> resultListOqe = query.getResultList();
//			String weldCount = "";
//			String layer = "";
//
//			for (SignatureOQES oqe : resultListOqe) {
//				if (oqe.getName() != null && oqe.getName().trim().equals("WELDER_COUNT")) {
//					weldCount = oqe.getValue();
//				} else if (oqe.getName() != null && oqe.getName().trim().equals("WELD_LAYER")) {
//					layer = oqe.getValue();
//				}
//			}
//
//			// Since the table is ordered descending, we are looping through the most recent
//			// signs first
//			// which means the layer from the most recent sign will usually be our highest
//			// layer. However,
//			// kicks and admin updates could potential mean our most recent sign isnt the
//			// highest layer,
//			// for this reason, we will check each time to make sure we are truly checking
//			// the highest layer
//			if (layer != null && Integer.parseInt(layer) > Integer.parseInt(highestLayer)) {
//				highestLayer = layer;
//				targetWelderCount = weldCount;
//				signsForCurrentLayer = 1;
//			} else if (highestLayer.equals(layer)) {
//				signsForCurrentLayer++;
//			}
//
//		}
//
//		if (Integer.parseInt(targetWelderCount) == signsForCurrentLayer) {
//			layerComplete = true;
//		}
//
//		if (layerComplete == true) {
//			Integer nextLayer = Integer.parseInt(highestLayer) + 1;
//
//			return nextLayer.toString();
//		} else {
//			return highestLayer;
//		}
	}
	
	// CGOLDM-2028 Updated for P1 NN.  These 2 routings for P1 are grouped with Weld Int or Final and layer logic needs to be different.  
//	private String getLastWeldIntFinalLayer(List<RoutingSignature> resultList) {
//		String highestLayer = "0";
//
//		// for each signature record, we need to query the oqe table to get its
//		// corresponding WELD_LAYER and WELDER_COUNT oqes (based on signatureId)
//		for (RoutingSignature result : resultList) {
//			long signatureId = result.getId();
//			Query query = em.createQuery(OQE_QUERY_P2);
//			query.setParameter("arg1", signatureId);
//			List<SignatureOQES> resultListOqe = query.getResultList();
//			String layer = "";
//
//			for (SignatureOQES oqe : resultListOqe) {
//				if (oqe.getName() != null && oqe.getName().trim().equals("WELD_LAYER")) {
//					layer = oqe.getValue();
//				}
//			}
//
//			// Since the table is ordered descending, we are looping through the most recent
//			// signs first
//			// which means the layer from the most recent sign will usually be our highest
//			// layer. However,
//			// kicks and admin updates could potential mean our most recent sign isnt the
//			// highest layer,
//			// for this reason, we will check each time to make sure we are truly checking
//			// the highest layer
//			if (layer != null && Integer.parseInt(layer) > Integer.parseInt(highestLayer)) {
//				highestLayer = layer;
//			}
//		}
//		return highestLayer;
//	}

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
