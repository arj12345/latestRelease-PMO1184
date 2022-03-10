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
	private final String OQE_QUERY = "SELECT a from SignatureOqe a where  a.id.signatureId = :arg1";
	
	private final String PIP_TRADE_RTI = "PIP TRADE RTI";  // Special LeadP1 routing that needs to determine INTERIM_SIGN or FINAL_SIGN special condition for transition

	private RoutingSignatureJson lastPrevSignature;
	private List<SignatureOqeJson> oqes;
	private List<SignatureWithOqesFillersAndProcessTypeJson> signatures;
	private EntityManager em;

	public LeadType(EntityManager em, List<SignatureWithOqesFillersAndProcessTypeJson> signatures,
			RoutingSignatureJson lastPrevSignature, List<SignatureOqeJson> oqes) {
		super();
		this.em = em;
		this.signatures = signatures;
		this.lastPrevSignature = lastPrevSignature;
		this.oqes = oqes;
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

			if (routingType.contains(PIP_TRADE_RTI) 
					&& isSignatureKicked != "K"
					&& (signatureType.equals("S") || signatureType.equals("P"))) {
				badges.add(signersBadge);
			}

		}

		return badges;
	}

	private List<String> verifyBadgesAndSignCount(List<RoutingSignature> roAssignSigs) {

		List<String> badges = new ArrayList<>();

		// for each signature record, we need to query the oqe table to get its
		// corresponding BADGE_NUMBER1, BADGE_NUMBER2, and BADGE_NUMBER3 oqes
		for (RoutingSignature result : roAssignSigs) {
			long signatureId = result.getId();
			Query query = em.createQuery(OQE_QUERY);
			query.setParameter("arg1", signatureId);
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
		}

		return badges;

	}

	public String getSpecialConditon() {
		String conditionName = "NONE";

		String routingType = lastPrevSignature.getRoutingType();
		String xref = lastPrevSignature.getXrefId();
		String xrefSeq = lastPrevSignature.getXrefSeq();

		if (routingType.contains(PIP_TRADE_RTI)) {

			Query query = em.createQuery(ROASSIGN_SIGNATURES_QUERY);

			query.setParameter("arg1", xref);
			query.setParameter("arg2", xrefSeq);

			List<RoutingSignature> resultList = query.getResultList();

			System.out.println("FOUND " + resultList.size() + " SIGNATURES");

			List<String> roAssignBadges = verifyBadgesAndSignCount(resultList);
			List<String> userPrevdBadge = getValidPrevBadges();
			
			System.out.println("ROASSIGN Badges from OQE entry");
			System.out.println(roAssignBadges);
			System.out.println("Valid Prevd Sign Badges on PIP_TRADE_RTI");
			System.out.println(userPrevdBadge);

			// Might be oversimplified just to check size but need to be careful on exact badge number checks.  SuperUser Signs could have valid PIP_TRADE_RTI signs with different badge numbers.
			if (userPrevdBadge.size() >= roAssignBadges.size()) {
				conditionName = "FINAL_SIGN";
			} else {
				conditionName = "INTERIM_SIGN";
			}
		}

		System.out.println(routingType + " will use condition " + conditionName);

		return conditionName;

	}

}
