package com.gdeb.pplscpj.backend.transaction;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.InitializeJointRequestJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.RoutingsSummaryPK;
import com.gdeb.pplscpj.db.model.StateTransition;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.PaperlessUtils;
import com.gdeb.pplscpj.util.UserAuthException;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.gdeb.pplscpj.backend.routings.RTsP1;
import com.gdeb.pplscpj.backend.routings.OptionalP1;
import com.gdeb.pplscpj.backend.routings.OptionalP2;
import com.google.gson.Gson;

public class InitializeJointTransaction extends Transaction {

	private String output;
	private byte[] body;
	private String xref;
	private String sequence;
	private String hull;
	private String processType;
	private Timestamp lastModified;

	private final String ROUTINGS_QUERY = "SELECT A FROM Routing A where a.id.processType = :arg1";
	private final String STATE_TRANSITION_QUERY = "SELECT A FROM StateTransition A WHERE a.id.currentRoutingType = 'INITIAL'";

	// This query will check for a existing overall data record for the given XREF
	// and at status NOT ISSUED. Covers the Cut Chit scenarios
	// and prevents a new OverallData record from being created.
	private final String CHECK_FOR_EXISTING_OVERALLDATA = "SELECT A FROM OverallData A where a.xrefId = :arg1";

	public InitializeJointTransaction(EntityManager em, SessionContext sc, byte[] body) {
		super(em, sc);
		this.body = body;
	}

	@Override
	public void execute() {

		Gson gsonG = new Gson();
		JsonParser parser = new JsonParser();

		JsonElement json = null;

		json = gson.fromJson(new String(body), JsonElement.class);

		InitializeJointRequestJson request = Chason.convert(em, InitializeJointRequestJson.class, json);
		OverallData odRecord = request.getOverallData();

		this.xref = odRecord.getXrefId();
		this.sequence = odRecord.getCurrentXrefSeq();
		this.processType = odRecord.getProcessType();
		this.hull = odRecord.getHull();
		this.lastModified = odRecord.getLastModified();

		System.out.println("Initializing " + this.xref + "/" + this.sequence + "/" + this.processType);

		String lastModifiedString = request.getLastModified();
		String rtType = request.getRTType();
		String info = request.getInfo();

		JsonObject infoObj = gsonG.fromJson(info, JsonElement.class).getAsJsonObject();

		JsonElement jointType = infoObj.get("jointType");
		JsonElement leadTrade = infoObj.get("leadTrade");

//		System.out.println(jointType.toString());
//		System.out.println(leadTrade.toString());

		System.out.println("RT: " + rtType + " Lead Trade: " + leadTrade + " Joint Type: " + jointType);
		System.out.println("OVERALL DATA LAST MODIFIED STRING" + lastModifiedString);

		boolean isXrefUpToDate = PaperlessUtils.isXrefUpToDate(em, this.xref, lastModifiedString);

		if (!isXrefUpToDate) {
			throw new OutOfSyncException("This xref is not in sync with the database, please refresh your page");
		}

		boolean isSuperUser = checkForSuperUser(this.processType);

		if (isSuperUser == false) {
			// query authorization table and get list of appropriate user roles

			Query authQuery = em.createQuery(
					"Select a.rolesAllowed from Authorization a where a.id.action = :arg1 and a.id.signType = :arg2 and a.id.signDetails = :arg3 and a.id.processType = :arg4");

			authQuery.setParameter("arg1", "ISSUE JOINT");
			authQuery.setParameter("arg2", "ISSUE JOINT");
			authQuery.setParameter("arg3", "Regular");
			authQuery.setParameter("arg4", this.processType);

			List<String> resultList = authQuery.getResultList();

			String[] userRoles = new String[0];
			String roles = "";

			if (resultList.size() > 0) {
				roles = resultList.get(0);
				if (roles != null) {
					userRoles = roles.split(",");
				}
			}

			boolean doesUserHavePermission = false;
			for (String role : userRoles) {
				if (sc.isCallerInRole(role.trim())) {
					doesUserHavePermission = true;
					System.out.println("User has permission to sign with role " + role);
					break;
				}
			}

			// checking for userID
			if (doesUserHavePermission == false) {
				for (String role : userRoles) {
					if (sc.getCallerPrincipal().getName() != null
							&& sc.getCallerPrincipal().getName().equals(role.trim())) {
						doesUserHavePermission = true;
						break;
					}
				}
			}

			if (doesUserHavePermission == false) {
				throw new UserAuthException("User does not have permissions to initialize joint");
			}
		}

		String userName = odRecord.getLastModifiedUser();
		String jointNumber = odRecord.getJointNo();
		String initRoutingType = this.getInitialRouting();

		// Validate and correct any potential issues with the record before em persist
		this.validateRecord(odRecord, initRoutingType);

		// Only persist the record if none already exist.
		if (!checkExistingODRecord()) {
			em.persist(odRecord);
		} else {
			// Cut Chit Scenario. The Initial routing type for P2 joints needs to be REFIT.
//				initRoutingType = "REFIT";
			odRecord.setCurrentRouting(initRoutingType);
			em.merge(odRecord);
		}

		insertOrUpdateOverallSeqDataTable(this.xref, this.sequence, userName, processType, jointNumber, hull,
				initRoutingType, new Timestamp(new Date().getTime()));

		// Query the Routing Table to get all available routings that are required to be
		// created for this
		// Joint during initialization.
		Query query = em.createQuery(ROUTINGS_QUERY);

		query.setParameter("arg1", this.processType); // We only want to get the routings for this type of joint.
		// e.g.
		List<Routing> routingTypes = query.getResultList();

		for (Routing routingType : routingTypes) {

			String currentRoutingFlag = "N"; // Defaulted to No

			if (initRoutingType.equals(routingType.getId().getRoutingType())) {
				currentRoutingFlag = "Y"; // Set this Routing to be current routing type if being initialize and
				// coming from State Transition table.
			}

			RoutingsSummaryPK recordPK = new RoutingsSummaryPK();
			RoutingsSummary record = new RoutingsSummary();

			BigDecimal displayOrder = routingType.getRoutingOrder();

			String routing = routingType.getId().getRoutingType();

			// Set the PK data for this record
			recordPK.setXrefId(this.xref);
			recordPK.setXrefSeq(this.sequence);
			recordPK.setProcessType(this.processType);
			recordPK.setRoutingType(routing); // Very important part that sets all the
			// available
			// routing types for this type of joint
			record.setId(recordPK);

			// Set additional data for routing summary record, can be updated through update
			// service
			record.setStatus("O");
			record.setCurrentRouting(currentRoutingFlag);
			record.setDisplayOrder(displayOrder);
			record.setDetails(routingType.getDisplayName());
			record.setCreationDate(new Timestamp(new Date().getTime()));
			record.setHull(hull);
			record.setActivated("Y"); // Default all to Y

			// This REFIT rule applies to CPJ P1 NN and P2 types
			if (routing.equalsIgnoreCase("REFIT") && this.sequence.equals("01")) {
				record.setActivated("N");
			}

			if (this.processType.equals("P2")) {

				if (OptionalP2.includes(routing)) {

					if (routing.equals(OptionalP2.BUDDY_CHECK.getRoutingName()) && leadTrade != null
							&& leadTrade.toString().contains("904")) {
						// Must use contains since jsonelement includes double quotes in string.
						System.out.println(routing + " 904 LT case, leave activated.");

					} else {
						System.out.println("Deactivating " + routing);
						record.setActivated("N");
					}
				}

			} else if (this.processType.equals("P1")) {

				if (OptionalP1.includes(routing)) {

					// P1 BUDDY CHECK and CONSUMABLE INSERT Optional routings are special cases that
					// depend on leadTrade and butt weld criterias

					if (routing.equals(OptionalP1.BUDDY_CHECK.getRoutingName()) && leadTrade != null
							&& leadTrade.toString().contains("904")) {
						// Must use contains since jsonelement includes double quotes in string.
						System.out.println(routing + " 904 LT case, leave activated.");

					} else if (routing.equals(OptionalP1.CONSUMABLE_INSERT.getRoutingName()) && jointType != null
							&& jointType.toString().contains("WB")) {
						System.out.println(routing + " Butt Weld (WB) case, leave activated.");
					} else {
						System.out.println(routing + " deactivated.");
						record.setActivated("N");
					}
				}

				if (rtType.equals("NOTRT")) { // Comes from client side payload value for rtType

					if (RTsP1.includes(routing)) {
						System.out.println("Deactivating " + routing);
						record.setActivated("N");
					}
				}
			}

			em.persist(record);
		}

		em.flush();

		// To remove all instances of a particular entity class, including subclasses,
		// completely clear the cache.
		em.getEntityManagerFactory().getCache().evictAll();

		SimpleResponse response = createResponse(odRecord);
		setOutput(response);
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

	private void insertOrUpdateOverallSeqDataTable(String xref, String sequence, String username, String processType,
			String jointNumber, String hull, String nextRouting, Timestamp dateTime) {
		Query queryForXref = em
				.createQuery("select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		queryForXref.setParameter("arg1", xref);
		queryForXref.setParameter("arg2", sequence);

		List<OverallXrefSeqData> overallDataList = queryForXref.getResultList();

		OverallXrefSeqData overallSeqDataJpa = new OverallXrefSeqData();

		OverallXrefSeqDataPK overallSeqDataPK = new OverallXrefSeqDataPK();

		overallSeqDataPK.setXrefId(xref);
		overallSeqDataPK.setXrefSeq(sequence);

		overallSeqDataJpa.setId(overallSeqDataPK);
		overallSeqDataJpa.setCreatedTime(dateTime);// for intialize joint
		overallSeqDataJpa.setCurrentRouting(nextRouting);
		overallSeqDataJpa.setDeficiencyCode(null);
		overallSeqDataJpa.setDeficiencyDescription(null);
		overallSeqDataJpa.setEventType("INIT");
		overallSeqDataJpa.setHull(hull);
		overallSeqDataJpa.setIssuedTime(dateTime);// for intialize joint
		overallSeqDataJpa.setJointNo(jointNumber);
		overallSeqDataJpa.setLastModifiedUser(username);
		overallSeqDataJpa.setModifiedTime(dateTime);
		overallSeqDataJpa.setOtherDescription(null);
		overallSeqDataJpa.setProcessCode(null);
		overallSeqDataJpa.setProcessDescription(null);
		overallSeqDataJpa.setProcessType(processType);
		overallSeqDataJpa.setStatus("O");

		// if the xref already exists in the table, we need to update the record
		if (overallDataList.size() > 0) {
			em.merge(overallSeqDataJpa);
		}
		// if the xref does not yet exist, we need to insert it into the table
		else {
			em.persist(overallSeqDataJpa);
		}
	}

	// Will check the DB for a existing record and return true if verfied. (e.g
	// created already but updated through Cut Chit).
	// If no record already exists then we can proceed with persitsting a new record
	// to the table.
	private boolean checkExistingODRecord() {

		Query query = em.createQuery(CHECK_FOR_EXISTING_OVERALLDATA);

		query.setParameter("arg1", this.xref);
		List<OverallData> odRecords = query.getResultList();

		// Just need to check that we have one. In fact there should only be one record
		// since XREF is a primary key in this table
		if (odRecords.size() > 0) {
			System.out.println("Overall Data Records found, do not create a new DB record.");
			return true;
		} else
			return false;

	}

	private void validateRecord(OverallData record, String initRoutingType) {

		// Set the XREF to be the input paramerter from service
		record.setXrefId(this.xref);
		record.setCurrentXrefSeq(this.sequence);
		record.setProcessType(this.processType);

		// If we were able to obtain a valid record back from State Transition Table
		// then set it, else we will
		// leave it to the json body/payload to assign the current routing.
		if (!initRoutingType.isEmpty()) {
			record.setCurrentRouting(initRoutingType);
		}

		// Comments table has a timestamp field that always needs to be set to now time
		// right before persisting to DB.
		// Handle this within the java webservice.
		record.setLastModified(new Timestamp(new Date().getTime()));

	}

	/*
	 * Given the processType, currentRouting as blank and xref sequence this method
	 * will query the state transition table for one unique record that will provide
	 * the initial routing type to be set during joint initialization. Initial
	 * Routings for P2 must match up exactly with what is in the CPJ State
	 * transition table. 1. SEQUENCE=01 (Condition field) 2. SEQUENCE>01 (Condition
	 * field) 3. INITIAL (Current Routing field)
	 */
	private String getInitialRouting() {

		String initialRoutingType = "";

		String tableConditionPlusXREFSeq = "SEQUENCE=" + this.sequence;

		int sequenceInt = Integer.parseInt(this.sequence);

		if (sequenceInt > 1) {
			tableConditionPlusXREFSeq = "SEQUENCE>01";
		}

		try {
			Query stQuery = em.createQuery(STATE_TRANSITION_QUERY); // Get only State Transition Records that are
																	// "INITIAL" routing

			List<StateTransition> stateTransitions = stQuery.getResultList();

			System.out.println("Finding INITIAL routing in State Transition table ...");

			for (StateTransition st : stateTransitions) {
//				System.out.println(st.toString());

				if (st.getId().getProcessType().equals(this.processType)
						&& st.getCondition().contains(tableConditionPlusXREFSeq)) {
					initialRoutingType = st.getId().getNextRoutingType();
				} else if (st.getId().getProcessType().equals(this.processType) && st.getCondition().contains("NONE")) {
					initialRoutingType = st.getId().getNextRoutingType();
				}
			}

		} catch (Throwable e) {
			throw new BadRequestException("Unable to query state transistion table.");
		}

		System.out.println("Initial Routing found: " + initialRoutingType);

		return initialRoutingType;
	}

	private SimpleResponse createResponse(OverallData odRecord) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(odRecord));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}

}
