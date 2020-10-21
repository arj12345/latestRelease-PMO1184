package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.AdminUpdateRecordJson;
import com.gdeb.pplscpj.backend.json.FillerOqeJson;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignWithOqesRequestJson;
import com.gdeb.pplscpj.backend.json.SignatureOqeJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.FillerOqe;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.google.gson.JsonElement;

public class ExecuteSignTransaction extends Transaction {

	private byte[] content;
	private String output;

	public ExecuteSignTransaction(EntityManager em, SessionContext sc, byte[] content) {
		super(em, sc);
		this.content = content;
	}

	@Override
	public void execute() {

		SignWithOqesRequestJson json = null;

		boolean correctiveSign = false;

		try {
			json = gson.fromJson(toJson(content), SignWithOqesRequestJson.class);
		} catch (Throwable e) {
		}
		if (json == null) {
			throw new BadRequestException("Form provided was improperly formatted.");
		}

		List<AdminUpdateRecordJson> adminUpdateAllPrevsAndKicks = json.getAdminUpdatePrevsList();

		adminUpdateAllPrevsAndKicks.forEach(record -> {
			System.out.println("Corrective Sign Record: " + record);
		});

		if (adminUpdateAllPrevsAndKicks != null && adminUpdateAllPrevsAndKicks.size() > 0) {
			correctiveSign = true;
		}

		String processType = json.getProcessType();
		String jointNumber = json.getJointNumber();
		String hull = json.getHull();
		String condition = json.getCondition();
		RoutingSignatureJson routingSignature = json.getRoutingSignatureRecord();
		List<SignatureOqeJson> oqeList = json.getRoutingOqeList();
		List<FillerOqeJson> fillerList = json.getFillerOqeList();
		String signType = routingSignature.getSignType();

		BigDecimal changeNumber;

		JsonElement routingSignatureElement = Chason.convert(routingSignature);
		RoutingSignature routingSignatureJpa = Chason.convert(em, RoutingSignature.class, routingSignatureElement);

		String routingType = routingSignatureJpa.getRoutingType();

		routingSignatureJpa.setDateTime(new Timestamp(new Date().getTime()));
		// Setting the id to 0 since null is not allowed to be inserted. However, the
		// table will take care of the autogeneration of a new Id.
		routingSignatureJpa.setId(0);

		// If this is a corrective sign get the Pending Kick Record and the change
		// number from this record.
		if (correctiveSign) {
			changeNumber = getChangeNumberFromPendingKick(routingSignatureJpa);
			routingSignatureJpa.setChangeNumber(changeNumber);
		} else {
			changeNumber = BigDecimal.valueOf(determineChangeNumberForSignature(routingSignatureJpa.getXrefId()));
			routingSignatureJpa.setChangeNumber(changeNumber);
		}

		List<String> requiredRoutingStrings = getRequiredRoutings(processType, routingType);

		checkForRequiredOqes(requiredRoutingStrings, oqeList);

		em.persist(routingSignatureJpa);

		// query the signature table to get record with same xref, user and HIGHEST id,
		// so that
		// we can set that id on the oqe that goes into the oqe table
		long signatureId = getIdForOqe(routingSignatureJpa.getXrefId(), routingSignatureJpa.getUsername());

		for (SignatureOqeJson oqe : oqeList) {
			JsonElement signatureOqeElement = Chason.convert(oqe);
			SignatureOqe signatureOqeJpa = Chason.convert(em, SignatureOqe.class, signatureOqeElement);

			signatureOqeJpa.getId().setSignatureId(signatureId);
			em.persist(signatureOqeJpa);
		}

		if (fillerList != null && fillerList.size() > 0) {
			for (FillerOqeJson filler : fillerList) {
				JsonElement fillerOqeElement = Chason.convert(filler);
				FillerOqe fillerOqeJpa = Chason.convert(em, FillerOqe.class, fillerOqeElement);

				fillerOqeJpa.getId().setSignatureId(signatureId);
				em.persist(fillerOqeJpa);
			}
		}

		String nextRouting = getNextRouting(routingType, processType, signType, condition);

		System.out.println("Current Routing: " + routingType + " Going to Next Routing: " + nextRouting);

		// Clear the Admin Update Kick Record's pending flag
		clearRoutingPendingFlag(routingSignatureJpa.getXrefId(), routingType, changeNumber);

		insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
				routingSignatureJpa.getUsername(), processType, routingType, jointNumber, hull, nextRouting,
				routingSignatureJpa.getDateTime());

		updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(), processType,
				routingType, nextRouting, routingSignatureJpa.getSignType());

		// If this is a corrective sign, run through the play through logic until there
		// are no more nextRoutings
		if (correctiveSign) {
			playThroughToNextRouting(adminUpdateAllPrevsAndKicks, nextRouting, routingSignatureJpa, processType,
					jointNumber, hull, changeNumber);
		}

		em.flush();
		em.getEntityManagerFactory().getCache().evictAll();

		// SimpleResponse response = createResponse(nextRouting);
		// setOutput(response);

		output = nextRouting;
	}

	private void playThroughToNextRouting(List<AdminUpdateRecordJson> adminUpdateAllPrevsAndKicks, String nextRouting,
			RoutingSignature routingSignatureJpa, String processType, String jointNumber, String hull,
			BigDecimal changeNumber) {
		// play through each prev or regular sign until it hits the first kick or there
		// are no more valid signatures
		boolean playThrough = true;

		// If the routing we are looking at is WELD INT OR FINAL we will need to stop on
		// Pending Kicks within the layers and end the play through. If we hit a valid
		// good sign (S or P) that indicates
		// to that it is final layer answered as "Yes" then we will getNextRouting which
		// should be FINAL NDT
//		if (nextRouting.equals("WELD INT OR FINAL")) {
//			for (AdminUpdateRecordJson record : adminUpdateAllPrevsAndKicks) {
//
//				System.out.println("\nAnalyzing a possible Play Through Kick/Prev/Reg. Signature: "
//						+ record.getRoutingType() + " - " + record.getSignType() + " - " + record.getId()
//						+ " condition: " + record.getCondition());
//
//				if (record.getRoutingType().equals(nextRouting)) {
//					// If the play thru has already started and we find a admin update kick
//					// then we need to stop any further play thru's and
//					// finish up this transaction.
//					if (record.getSignType().equals("K")) {
//						System.out.println("A Admin Update Editorial Kick record was found.  Stop the play through.");
//						playThrough = false; // end the play through and while loop
////					break;
//					}
////					else if (record.getSignType().equals("P") || record.getSignType().equals("S")  && record.getIsFinalLayer = true) {
////
////						nextRouting = getNextRouting(record.getRoutingType(), processType, "S", "NONE");
////						System.out.println(
////								"A Valid Signature Record (Reg. Sign or AU Prev) was found.  Play through this routing and go to next routing = "
////										+ nextRouting);
////
////						clearRoutingPendingFlag(routingSignatureJpa.getXrefId(), record.getRoutingType());
////
////						insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(),
////								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
////								record.getRoutingType(), jointNumber, hull, nextRouting,
////								routingSignatureJpa.getDateTime());
////
////						updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
////								processType, record.getRoutingType(), nextRouting, "S");
////
//////					return nextRouting;
////
////					}
//				} else {
//					System.out.println("Next Routing " + nextRouting + " and current analyzed routing "
//							+ record.getRoutingType() + " do not match, go to next play through routing.");
//				}
//			}
//		}

		while (playThrough) {
			for (AdminUpdateRecordJson record : adminUpdateAllPrevsAndKicks) {

				System.out.println("\nAnalyzing a possible Play Through Kick/Prev/Reg. Signature: "
						+ record.getRoutingType() + " - " + record.getSignType() + " - " + record.getId()
						+ " condition: " + record.getCondition());

				if (record.getRoutingType().equals(nextRouting)) {
					// If the play thru has already started and we find a admin update kick
					// then we need to stop any further play thru's and
					// finish up this transaction.
					if (record.getSignType().equals("K")) {
						System.out.println("A Admin Update Editorial Kick record was found.  Stop the play through.");
						playThrough = false; // end the play through and while loop
						break;
					} else if ((record.getSignType().equals("P") || record.getSignType().equals("S"))
							&& !nextRouting.equals("WELD INT OR FINAL")) {

						nextRouting = getNextRouting(record.getRoutingType(), processType, "S", "NONE");
						System.out.println(
								"A Valid Signature Record (Reg. Sign or AU Prev) was found.  Play through this routing and go to next routing = "
										+ nextRouting);

						clearRoutingPendingFlag(routingSignatureJpa.getXrefId(), record.getRoutingType(), changeNumber);

						insertOrUpdateOverallDataTable(routingSignatureJpa.getXrefId(),
								routingSignatureJpa.getXrefSeq(), routingSignatureJpa.getUsername(), processType,
								record.getRoutingType(), jointNumber, hull, nextRouting,
								routingSignatureJpa.getDateTime());

						updateRoutingsSummaryTable(routingSignatureJpa.getXrefId(), routingSignatureJpa.getXrefSeq(),
								processType, record.getRoutingType(), nextRouting, "S");

//					return nextRouting;

					}
				} else {
					System.out.println("Next Routing " + nextRouting + " and current analyzed routing "
							+ record.getRoutingType() + " do not match, go to next play through routing.");
				}
			}

			playThrough = false; // end the play through and while loop
		}

	}

	private void clearRoutingPendingFlag(String xref, String routingType, BigDecimal changeNumber) {
		Query queryId = em.createQuery(
				"select a from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.changeNumber = :arg3");

		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", routingType);
		queryId.setParameter("arg3", changeNumber);

		List<RoutingSignature> signatureList = queryId.getResultList();

		System.out
				.println("Clear Pending Flag on " + xref + " Routing Type " + routingType + " Sign ID " + changeNumber);

		for (RoutingSignature sig : signatureList) {
//			System.out.println("Clear Pending Flag on " + sig.getCorrectiveSignerId() + " Routing Type " + sig.getRoutingType());
			if (sig.getPending() != null && sig.getPending() != "") {
				sig.setPending(null);
				em.merge(sig);
			}
		}

	}

	private SimpleResponse createResponse(String results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	private Integer determineChangeNumberForSignature(String xref) {
		Integer changeNumber = 1;

		Query queryOqe = em.createQuery("Select max(a.changeNumber) from RoutingSignature a where a.xrefId = :arg1");

		queryOqe.setParameter("arg1", xref);

		List<BigDecimal> maxChange = queryOqe.getResultList();

		if (maxChange != null && maxChange.size() > 0) {
			if (maxChange.get(0) != null) {
				for (BigDecimal max : maxChange) {
					changeNumber = max.intValueExact() + 1;
					break;
				}
			}
		}
		return changeNumber;
	}

	private BigDecimal getChangeNumberFromPendingKick(RoutingSignature routingSignatureJpa) {
		Query queryId = em.createQuery(
				"select a.changeNumber from RoutingSignature a where a.xrefId = :arg1 and a.routingType = :arg2 and a.signType = 'K' and a.pending = 'P'");

		queryId.setParameter("arg1", routingSignatureJpa.getXrefId());
		queryId.setParameter("arg2", routingSignatureJpa.getRoutingType());

		List requiredRoutings = queryId.getResultList();

		BigDecimal changeNumber = (BigDecimal) requiredRoutings.get(0);

		return changeNumber;
	}

	private List<String> getRequiredRoutings(String processType, String routingType) {
		Query queryOqe = em.createQuery(
				"Select a from RoutingTypeOqe a where a.id.processType = :arg1 and a.id.routingType = :arg2 and a.oqeRequired = 'Y'");

		queryOqe.setParameter("arg1", processType);
		queryOqe.setParameter("arg2", routingType);

		List<RoutingTypeOqe> requiredRoutings = queryOqe.getResultList();
		List<String> requiredRoutingStrings = new ArrayList<>();
		for (RoutingTypeOqe req : requiredRoutings) {
			requiredRoutingStrings.add(req.getOqeDisplayname());
		}

		return requiredRoutingStrings;
	}

	private void checkForRequiredOqes(List<String> requiredRoutingStrings, List<SignatureOqeJson> oqeList) {
		// if name of oqe matches up with required name from required oqe query, we need
		// to make sure that value
		// is not blank or null.
		for (SignatureOqeJson oqe : oqeList) {
			if (oqe.getId() != null) {
				if (requiredRoutingStrings.contains(oqe.getId().getName())) {
					if (oqe.getValue() != null && !oqe.getValue().trim().isEmpty()) {
						throw new BadRequestException("Required oqe fields cannot be blank. The required oqe "
								+ oqe.getId().getName() + " did not have a value.");
					}
				}
			} else {
				throw new BadRequestException(
						"No Id was provided for the oqe record. The id is composed of a name as well as a signatureId.");
			}
		}
	}

	private long getIdForOqe(String xref, String user) {
		Query queryId = em
				.createQuery("select max(a.id) from RoutingSignature a where a.xrefId = :arg1 and a.username = :arg2");

		queryId.setParameter("arg1", xref);
		queryId.setParameter("arg2", user);

		List requiredRoutings = queryId.getResultList();

		long id = (long) requiredRoutings.get(0);

		return id;
	}

	private String getNextRouting(String routingType, String processType, String signType, String condition) {
		Query queryId = em.createQuery(
				"select a.id.nextRoutingType from StateTransition a where a.id.currentRoutingType = :arg1 and a.id.processType = :arg2"
						+ " and a.action = :arg3 and a.condition = :arg4");

		queryId.setParameter("arg1", routingType);
		queryId.setParameter("arg2", processType);
		queryId.setParameter("arg3", signType);
		queryId.setParameter("arg4", condition);

		// Need to get a "List" when you get the query results, however this should
		// always just be one record.
		List<String> nextRoutingList = queryId.getResultList();

		String nextRouting = "";

		if (nextRoutingList != null) {
			nextRouting = nextRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find next routing/state in the state transition table");
		}

		return nextRouting;
	}

	private void insertOrUpdateOverallDataTable(String xref, String sequence, String username, String processType,
			String routingType, String jointNumber, String hull, String nextRouting, Timestamp dateTime) {
		Query queryForXref = em.createQuery("select a from OverallData a where a.xrefId = :arg1");

		queryForXref.setParameter("arg1", xref);

		List<OverallData> overallDataList = queryForXref.getResultList();

		OverallData overallDataJpa = new OverallData();

		overallDataJpa.setXrefId(xref);
		overallDataJpa.setXrefSeq(sequence);
		overallDataJpa.setHull(hull);
		overallDataJpa.setJointNo(jointNumber);
		overallDataJpa.setLastModified(dateTime);
		overallDataJpa.setLastModifiedUser(username);
		overallDataJpa.setProcessType(processType);

		// If we get COMPLETE back from the state transition table, that means we have
		// signed off on FINAL NDT, in that case
		// we want to set the routing to stay at FINAL NDT, but have the status set to
		// signed
		if (determineIfXrefComplete(nextRouting)) {
			overallDataJpa.setStatus("S");
			overallDataJpa.setCurrentRouting(routingType);
		}
		// If we do not get COMPLETE back from the state transition table, then we are
		// moving on to our next routing step
		// in that case we will set the current routing to the one we will be
		// transitioning to, and set the status to open
		else {
			overallDataJpa.setStatus("O");
			overallDataJpa.setCurrentRouting(nextRouting);
		}

		// if the xref already exists in the table, we need to update the record
		if (overallDataList.size() > 0) {
			em.merge(overallDataJpa);
		}
		// if the xref does not yet exist, we need to insert it into the table
		else {
			em.persist(overallDataJpa);
		}
	}

	private boolean determineIfXrefComplete(String nextRouting) {
		if (nextRouting.equals("COMPLETE")) {
			return true;
		} else {
			return false;
		}
	}

	private void updateRoutingsSummaryTable(String xref, String sequence, String processType, String routingType,
			String nextRoutingType, String signType) {

		// GET the current records from the table so we can set all of the appropriate
		// values.. Tried skipping this step
		// with JPA it seems you cannot update a record if certain columns are set to
		// null

		Query queryForCurrentRouting = em.createQuery(
				"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

		queryForCurrentRouting.setParameter("arg1", xref);
		queryForCurrentRouting.setParameter("arg2", sequence);
		queryForCurrentRouting.setParameter("arg3", processType);
		queryForCurrentRouting.setParameter("arg4", routingType);

		List<RoutingsSummary> currentRoutingList = queryForCurrentRouting.getResultList();

		RoutingsSummary currentRouting;

		if (currentRoutingList != null) {
			currentRouting = currentRoutingList.get(0);
		} else {
			throw new BadRequestException("Unable to find record for xref in routing summary table");
		}

		// update the current routing to be signed/kick/or partial, and change
		// current_routing field to N
		currentRouting.setStatus(signType);
		currentRouting.setCurrentRouting("N");

		em.merge(currentRouting);

		// If we are signing for FINAL NDT we do not need to update the next routing
		// since there isn't one
		if (!routingType.equals("FINAL NDT")) {
			Query queryForNextRouting = em.createQuery(
					"select a from RoutingsSummary a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2 and a.id.processType = :arg3 and a.id.routingType = :arg4");

			queryForNextRouting.setParameter("arg1", xref);
			queryForNextRouting.setParameter("arg2", sequence);
			queryForNextRouting.setParameter("arg3", processType);
			queryForNextRouting.setParameter("arg4", nextRoutingType);

			List<RoutingsSummary> nextRoutingList = queryForNextRouting.getResultList();

			RoutingsSummary nextRouting;

			if (nextRoutingList != null) {
				nextRouting = nextRoutingList.get(0);
			} else {
				throw new BadRequestException("Unable to find record for xref in routing summary table");
			}

			// change next routing to be open, also change current_routing field to Y
			nextRouting.setStatus("O");
			nextRouting.setCurrentRouting("Y");
			nextRouting.setActivated("Y");

			em.merge(nextRouting);
		}

	}

	@Override
	public String getOutput() {
		return Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(output)).generateJson());
	}
}
