package com.gdeb.pplscpj.lead;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesFillersAndProcessTypeJson;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOqe;

public class LeadType {

	private final String ROASSIGN_SIGNATURES_QUERY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'ROASSIGN' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String EXISTING_SIGNS_QUERY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String OQE_QUERY = "SELECT a from SignatureOqe a where  a.id.signatureId = :arg1";

	private final String PIP_TRADE_RTI = "PIP TRADE RTI"; // Special LeadP1 routing that needs to determine INTERIM_SIGN
															// or FINAL_SIGN special condition for transition

	private final String CAULK_JS_RTI = "CAULK JS RTI"; // Special LeadC4 routing that needs to determine INTERIM_SIGN
														// or FINAL_SIGN special condition for transition
	
	private final String BURN_JS_RTI = "BURN JS RTI"; // Special LeadB4 routing that needs to determine INTERIM_SIGN
															// or FINAL_SIGN special condition for transition

	private final String ROASSIGN = "ROASSIGN";

	private RoutingSignatureJson lastPrevSignature;
	private List<SignatureOqeJson> oqes;
	private List<SignatureWithOqesFillersAndProcessTypeJson> signatures;
	private boolean exclusionInspection;
	private String action;
	private EntityManager em;

	public LeadType(EntityManager em, List<SignatureWithOqesFillersAndProcessTypeJson> signatures,
			RoutingSignatureJson lastPrevSignature, List<SignatureOqeJson> oqes, boolean exclusionInspection, String action) {
		super();
		this.em = em;
		this.signatures = signatures;
		this.lastPrevSignature = lastPrevSignature;
		this.oqes = oqes;
		this.exclusionInspection = exclusionInspection;
		this.action = action;
	}

	private List<String> getValidPrevBadges() {

		List<String> badges = new ArrayList<>();

		for (SignatureWithOqesFillersAndProcessTypeJson sigObject : this.signatures) {
			RoutingSignatureJson signature = sigObject.getSignature();
			String processType = sigObject.getProcessType();
			String routingType = signature.getRoutingType();
			String signersBadge = signature.getBadge();
			String isSignatureKicked = signature.getKicked();
			String signatureType = signature.getSignType();
			
			if ((routingType.contains(PIP_TRADE_RTI) || routingType.contains(CAULK_JS_RTI) || routingType.contains(BURN_JS_RTI)) && isSignatureKicked != "K"
					&& (signatureType.equals("S") || signatureType.equals("P"))) {
				badges.add(signersBadge);
			}

		}

		return badges;
	}

	private List<String> getROASSIGNBadges(String xref, String xrefSeq) {

		List<String> badges = new ArrayList<>();

		Query roAssignQuery = em.createQuery(ROASSIGN_SIGNATURES_QUERY);

		roAssignQuery.setParameter("arg1", xref);
		roAssignQuery.setParameter("arg2", xrefSeq);

		List<RoutingSignature> roAssignSigs = roAssignQuery.getResultList();

		int roAssignSigSize = roAssignSigs.size(); // Represents DB query to find the number of ROASSIGNS that is a
													// valid signature

		System.out.println("Found " + roAssignSigSize + " ROASSIGN Signature,  Should be one valid at most.");

		// for each signature record, we need to query the oqe table to get its
		// corresponding BADGE_NUMBER1, BADGE_NUMBER2, and BADGE_NUMBER3 oqes
		if (roAssignSigSize > 0) {
			for (RoutingSignature result : roAssignSigs) {
				long signatureID = result.getId();
				badges = getBadgeOQEsFromSignatureID(signatureID);
			}
		} else { // If no DB ROAssign signature found then look for possible Kick sign that is
					// being Prev'd by user through AUR or CC. Use this as valid ROASSIGN
			for (SignatureWithOqesFillersAndProcessTypeJson sigObject : this.signatures) {
				RoutingSignatureJson signature = sigObject.getSignature();
				String processType = sigObject.getProcessType();
				String routingType = signature.getRoutingType();
				String signersBadge = signature.getBadge();
				String isSignatureKicked = signature.getKicked();
				String signatureType = signature.getSignType();
				long signatureID = signature.getId(); // This is the unique ID to map to child OQEs table

//				System.out.println("Routing Type " + routingType);
//				System.out.println("Signature ID of ROASSIGN: " + signature.getId());

				if (routingType.contains(ROASSIGN)) { // Founda ROASSIGN Prevd record
					badges = getBadgeOQEsFromSignatureID(signatureID);
				}

			}

		}

		return badges;

	}

	// Given a unique SignatureID from parent Signature table foreign key map to
	// child oqes and look for badge 1, 2, 3 (Currently on ROASSIGN routing)
	// Return back a list badges or empty array.
	private List<String> getBadgeOQEsFromSignatureID(long signatureID) {

		List<String> badges = new ArrayList<>();

		Query query = em.createQuery(OQE_QUERY);
		query.setParameter("arg1", signatureID);
		List<SignatureOqe> resultListOqe = query.getResultList();

		for (SignatureOqe oqe : resultListOqe) {
			if (oqe.getId().getName() != null && oqe.getId().getName().trim().equals("BADGE_NUMBER1")) {
				if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
					badges.add(oqe.getValue());
					System.out.println("BADGE #1 found! Value: " + oqe.getValue());
				}
			} else if (oqe.getId().getName() != null && oqe.getId().getName().trim().equals("BADGE_NUMBER2")) {
				if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
					badges.add(oqe.getValue());
					System.out.println("BADGE #2 found! Value: " + oqe.getValue());
				}
			} else if (oqe.getId().getName() != null && oqe.getId().getName().trim().equals("BADGE_NUMBER3")) {
				if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
					badges.add(oqe.getValue());
					System.out.println("BADGE #3 found! Value: " + oqe.getValue());
				}
			}
		}

		return badges;

	}
	
	private int getExistingValidSigns(String xref, String xrefSeq, String routingType) {
		
		// get the existing signs for our current routing type to see how many more we need
		Query existingSignsQuery = em.createQuery(EXISTING_SIGNS_QUERY);
		
		existingSignsQuery.setParameter("arg1", xref);
		existingSignsQuery.setParameter("arg2", xrefSeq);
		existingSignsQuery.setParameter("arg3", routingType);
		
		List<RoutingSignature> resultList = existingSignsQuery.getResultList();
		System.out.println("Existing signs list size is: " + resultList.size());
		
		if(resultList != null & resultList.size()>0) {
			return resultList.size();
		}
		else {
			return 0;
		}
	}

	// Currently for all LEAD Type in the ROUTING_TYPE_OQES table there are all
	// defined with condition NONE.
	// There are some derived special conditions based on multiple Signer badges on
	// LEADP1 and LEADC4
	// These would be FINAL_SIGN, INTERIM_SIGN, and also a KICK_TO_ROASSIGN
	public String getSpecialConditon() {
		String conditionName = "NONE";

		String routingType = lastPrevSignature.getRoutingType();
		String xref = lastPrevSignature.getXrefId();
		String xrefSeq = lastPrevSignature.getXrefSeq();

		if (routingType.contains(PIP_TRADE_RTI) || routingType.contains(CAULK_JS_RTI) || routingType.contains(BURN_JS_RTI)) {

			List<String> roAssignBadges = getROASSIGNBadges(xref, xrefSeq);
			List<String> userPrevdBadge = getValidPrevBadges();
			int existingValidSignsSize = getExistingValidSigns(xref, xrefSeq, routingType);

			System.out.println("ROASSIGN Badges from OQE entry");
			System.out.println(roAssignBadges);
			System.out.println("Valid Prevd Sign Badges on " + routingType);
			System.out.println(userPrevdBadge);
			System.out.println("There are " + existingValidSignsSize + " valid Existing Signs on " + routingType);

			// Might be oversimplified just to check size but need to be careful on exact
			// badge number checks. SuperUser Signs could have valid PIP_TRADE_RTI signs
			// with different badge numbers.
			
			if(action.equals("REWORK")) {
				// In rework scenario, we have to add up the signs the user has preved + the existing signs that are already good.
				if ((userPrevdBadge.size()+existingValidSignsSize) >= roAssignBadges.size()) {
					if((routingType.contains(PIP_TRADE_RTI) || routingType.contains(BURN_JS_RTI)) && exclusionInspection) {
						conditionName = "FINAL_SIGN_PANEL";
					}
					else {
						conditionName = "FINAL_SIGN";
					}
				} else {
					conditionName = "INTERIM_SIGN";
				}
			}
			else if (action.equals("CUT_CHIT")) {
				// In cut chit scenario, we only care about the signs the user is preving, no need to look at already valid signatures
				if (userPrevdBadge.size() >= roAssignBadges.size()) {
					if((routingType.contains(PIP_TRADE_RTI) || routingType.contains(BURN_JS_RTI)) && exclusionInspection) {
						conditionName = "FINAL_SIGN_PANEL";
					}
					else {
						conditionName = "FINAL_SIGN";
					}
				} else {
					conditionName = "INTERIM_SIGN";
				}
			}
			
		}

		System.out.println(routingType + " will use condition " + conditionName);

		return conditionName;

	}

}
