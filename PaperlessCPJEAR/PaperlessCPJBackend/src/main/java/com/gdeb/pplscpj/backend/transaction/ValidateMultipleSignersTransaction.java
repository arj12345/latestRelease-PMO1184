package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.ValidateMultipleSignersResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;

public class ValidateMultipleSignersTransaction extends Transaction{

	private final String ROASSIGN_SIGNATURES_QUERY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = 'ROASSIGN' and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String EXISTING_SIGNS_QUERY = "SELECT a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and (a.signType = 'S' or a.signType = 'P') and a.kicked is NULL order by a.id desc";
	private final String OQE_QUERY = "SELECT a from SignatureOQES a where  a.id.signatureId = :arg1";// and (a.id.name = 'WELD_LAYER' or a.id.name = 'WELDER_COUNT')";
	private String output;
	private String xrefId;
	private String xrefSeq;
	private String processType;
	private String routingType;
	private String badge;
	
	private ValidateMultipleSignersResponse jsonResponse = new ValidateMultipleSignersResponse();
	//private String remainingSignCount;

	public ValidateMultipleSignersTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String processType, String routingType, String badge) {
		super(em, sc);
		this.xrefId = xrefId;
		this.xrefSeq = xrefSeq;
		this.processType = processType;
		this.routingType = routingType;
		this.badge = badge;
	}

	@Override
	public void execute() {
		boolean isSuperUser = checkForSuperUser(processType);
		
		//String responseToClient = "";
		
		Query query = em.createQuery(ROASSIGN_SIGNATURES_QUERY);
		
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);
		
		List<RoutingSignature> resultList = query.getResultList();
		
		System.out.println("FOUND " + resultList.size() + " SIGNATURES");
		
		verifyBadgesAndSignCount(resultList, isSuperUser);
		
		SimpleResponse response = createResponse(jsonResponse);
		
		setOutput(response);
		
	}
	
	private void verifyBadgesAndSignCount(List<RoutingSignature> roAssignSigs, boolean isSuperUser) {
		
		List<String> badges = new ArrayList<>();
		
		//String badge1 = "";
		//String badge2 = "";
		//String badge3 = "";
		
		// for each signature record, we need to query the oqe table to get its corresponding BADGE_NUMBER1, BADGE_NUMBER2, and BADGE_NUMBER3 oqes
		for(RoutingSignature result : roAssignSigs) {
			long signatureId = result.getId();
			Query query = em.createQuery(OQE_QUERY);
			query.setParameter("arg1", signatureId);
			List<SignatureOQES> resultListOqe = query.getResultList();
			
			for(SignatureOQES oqe : resultListOqe) {
				if(oqe.getName() !=null && oqe.getName().trim().equals("BADGE_NUMBER1")) {
					if(oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
						//badge1 = oqe.getValue();
						badges.add(oqe.getValue());
						
						System.out.println("BADGE #1 found! Value: " + oqe.getValue());
					}
				}
				else if(oqe.getName() !=null && oqe.getName().trim().equals("BADGE_NUMBER2")) {
					if(oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
						//badge2 = oqe.getValue();
						badges.add(oqe.getValue());
						
						System.out.println("BADGE #2 found! Value: " + oqe.getValue());
					}
				}
				else if(oqe.getName() !=null && oqe.getName().trim().equals("BADGE_NUMBER3")) {
					if(oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
						//badge3 = oqe.getValue();
						badges.add(oqe.getValue());
						
						System.out.println("BADGE #3 found! Value: " + oqe.getValue());
					}
				}
			}
		}
		
		int roAssignBadgesSize = badges.size();
		
		System.out.println("SIZE OF THE BADGE ARRAY IS " + roAssignBadgesSize);
		
		List<String> badgesToRemove = new ArrayList<>();
		//List<String> filteredDownBadges = new ArrayList<>();
		
		// get the existing signs for our current routing type to see how many more we need
		Query query = em.createQuery(EXISTING_SIGNS_QUERY);
		
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", xrefSeq);
		query.setParameter("arg3", routingType);
		
		List<RoutingSignature> resultList = query.getResultList();
		System.out.println("Existing signs list size is: " + resultList.size());
		boolean foundMatch = false;
		
		for(RoutingSignature sig : resultList) {
			// If a super user signed for a badge, we want to grab that badge instead of theres to filter out of the badges already signed for
			List<SignatureOQES> oqes = sig.getOQEs(em);
			SignatureOQES badgeEnteredOqe = oqes.stream().filter(oqe -> oqe.getName() != null && oqe.getName().equals("BADGE_SIGNING_FOR")).findFirst().orElse(null);
			
			String badge = "";
			
			if(badgeEnteredOqe != null && badgeEnteredOqe.getValue() != null && !badgeEnteredOqe.getValue().isEmpty()) {
				badge = badgeEnteredOqe.getValue();
			}
			else {
				badge = sig.getBadge();
			}

			System.out.println("Removing badge from list " + badge);
			badgesToRemove.add(badge);
		}
		
		badges.removeAll(badgesToRemove);
		
		for(String oqeBadge : badges) {
			if(oqeBadge.equals(badge)) {
				foundMatch = true;
				break; // found a valid badge
			}
		}
		
		jsonResponse.setBadges(badges);
		
		int existingSignsSize = resultList.size();
		
		if(!foundMatch && !isSuperUser) {
			jsonResponse.setCondition("NO_BADGE_MATCHED");
			jsonResponse.setCurrentValidSignCount(Integer.toString(existingSignsSize));
		}
		if(!foundMatch && isSuperUser) {
			jsonResponse.setCondition("NO_BADGE_MATCHED_SUPERUSER");
			String remainingSignsString  = calculateRemainingSigns(roAssignBadgesSize, existingSignsSize);
			jsonResponse.setRemainingSignCount(remainingSignsString);
			jsonResponse.setCurrentValidSignCount(Integer.toString(existingSignsSize));
		}
		if(foundMatch){
			jsonResponse.setCondition("MATCH_FOUND");
			String remainingSignsString  = calculateRemainingSigns(roAssignBadgesSize, existingSignsSize);
			jsonResponse.setRemainingSignCount(remainingSignsString);
			jsonResponse.setCurrentValidSignCount(Integer.toString(existingSignsSize));
		}
	}
	
	private String calculateRemainingSigns(int roAssignBadgesSize, int existingSignsSize) {
		int remainingSigns = (roAssignBadgesSize - existingSignsSize);
		
		String remainingSignsString = Integer.toString(remainingSigns);
		
		return remainingSignsString;
	}
	
	private boolean checkForSuperUser(String processType) {
		boolean isSuperUser = false;

		// query authorization table and get list of appropriate user roles

		Query authQuery = em.createQuery(
				"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.processType = :arg3");

		authQuery.setParameter("arg1", "SUPERUSER");
		authQuery.setParameter("arg2", "SUPERUSER");
		authQuery.setParameter("arg3", processType);
		

		List<String> resultList = authQuery.getResultList();

		String[] userRoles = new String[0];
		String roles = "";

		if (resultList.size() > 0) {
			roles = resultList.get(0);
			if (roles != null) {
				userRoles = roles.split(",");
			}
		}

		// checking for super user role
		for (String role : userRoles) {
			if (sc.isCallerInRole(role.trim())) {
				isSuperUser = true;
				break;
			}
		}

		// checking for userID
		if (isSuperUser == false) {
			for (String role : userRoles) {
				if (sc.getCallerPrincipal().getName() != null
						&& sc.getCallerPrincipal().getName().equals(role.trim())) {
					isSuperUser = true;
					break;
				}
			}
		}

		return isSuperUser;
	}
	
	private SimpleResponse createResponse(ValidateMultipleSignersResponse results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}
	
}
