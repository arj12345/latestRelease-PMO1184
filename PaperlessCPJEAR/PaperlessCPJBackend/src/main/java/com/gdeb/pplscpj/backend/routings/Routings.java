package com.gdeb.pplscpj.backend.routings;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.text.DecimalFormat;
import java.util.Date;
import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.RoutingsSummaryPK;
import com.google.gson.JsonElement;

public class Routings {

	protected EntityManager em;
	private String processType;
	private String hull;
	private String xref;
	private String sequence;
	private Integer nextSequenceI;
	private JsonElement jointType;
	private JsonElement leadTrade;
	private String rtType;
	private String initRoutingType;
	List<String> prevsListForRoutingsSummaryCheck;

	private final String ROUTINGS_QUERY = "SELECT A FROM Routing A where a.id.processType = :arg1";
	
	public Routings(EntityManager em, String processType, String hull, String xref, String sequence,
			JsonElement jointType, JsonElement leadTrade, String rtType, String initRoutingType) {
		this.em = em;
		this.processType = processType;
		this.hull = hull;
		this.xref = xref;
		this.sequence = sequence;
		this.jointType = jointType;
		this.leadTrade = leadTrade;
		this.rtType = rtType;
		this.initRoutingType = initRoutingType;
	}

	public Routings(EntityManager em, String processType, String hull, String xref, String sequence,
			Integer nextSequenceI, JsonElement jointType, JsonElement leadTrade, String rtType, String initRoutingType,
			List<String> prevsListForRoutingsSummaryCheck) {
		this.em = em;
		this.processType = processType;
		this.hull = hull;
		this.xref = xref;
		this.sequence = sequence;
		this.nextSequenceI = nextSequenceI;
		this.jointType = jointType;
		this.leadTrade = leadTrade;
		this.rtType = rtType;
		this.initRoutingType = initRoutingType;
		this.prevsListForRoutingsSummaryCheck = prevsListForRoutingsSummaryCheck;
	}

	/*
	 * Used for InitializeJointTransacation when issue joint is called on NOT ISSUED
	 */
	public void init() {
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
			//PMO-798 FLEXHOSE - For hybrid sign of FLEXHOSE build and install when the routings are initialized on first sign
			// the status of this routing (NONWELD for FLEXHOSE and FLEXHOSEI) needs to be set to Signed "S".
			if(displayOrder.compareTo(new BigDecimal(1)) == 0  && processType.startsWith("FLEXHOSE")){
				record.setStatus("S");
			}else{
				record.setStatus("O");

			}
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

					
					System.out.println("Deactivating " + routing);
					record.setActivated("N");
					
					//PMO-1184 Drop 3 we are now having the user decide if buddy check is required or not
					//based on oqe. we do not want to automatically activate it at LT904 anymore
//					if (routing.equals(OptionalP2.BUDDY_CHECK.getRoutingName()) && leadTrade != null
//							&& leadTrade.toString().contains("904")) {
//						// Must use contains since jsonelement includes double quotes in string.
//						System.out.println(routing + " 904 LT case, leave activated.");
//
//					}
				}

			} else if (this.processType.equals("P1")) {

				if (OptionalP1.includes(routing)) {

					// P1 BUDDY CHECK and CONSUMABLE INSERT Optional routings are special cases that
					// depend on leadTrade and butt weld criterias

//					if (routing.equals(OptionalP1.BUDDY_CHECK.getRoutingName()) && leadTrade != null
//							&& leadTrade.toString().contains("904")) {
//						// Must use contains since jsonelement includes double quotes in string.
//						System.out.println(routing + " 904 LT case, leave activated.");
//
//					} else
					if (routing.equals(OptionalP1.CONSUMABLE_INSERT.getRoutingName()) && jointType != null
							&& jointType.toString().contains("WB")) {
						System.out.println(routing + " Butt Weld (WB) case, leave activated.");
					} else {
						System.out.println(routing + " deactivated.");
						record.setActivated("N");
					}
				}

				if (!rtType.equals("RT")) { // Comes from client side payload value for rtType

					if (RTsP1.includes(routing)) {
						System.out.println("Deactivating " + routing);
						record.setActivated("N");
					}
				}
			}

			em.persist(record);
		}
	}

	public void initWithPrevsCC() {

		System.out.println("\n\n\t *** Cut Chit Init Routings Summary Records Start.");
		System.out.println("\tPrevs " + prevsListForRoutingsSummaryCheck.toString());
		System.out.println("\tCurrent Sequence: " + sequence);

		String paddedNextSequence = nextSequenceI.toString();

		// If the next sequence number is less than it needs to be padded with a leading
		// zero to match with ERS sequence number pattern
		if (nextSequenceI < 10) {
			DecimalFormat df = new DecimalFormat("00");
			paddedNextSequence = df.format(nextSequenceI);
		}

		try {
			// Query the Routing Table to get all available routings by processType
			Query query = em.createQuery(ROUTINGS_QUERY);
			query.setParameter("arg1", processType);

			List<Routing> routingTypes = query.getResultList();

			for (Routing routingType : routingTypes) {

				RoutingsSummaryPK recordPK = new RoutingsSummaryPK();
				RoutingsSummary record = new RoutingsSummary();
				BigDecimal displayOrder = routingType.getRoutingOrder();

				String routing = routingType.getId().getRoutingType();
//				String currentRoutingFlag = "N"; // Defaulted to No

				// Set the PK data for this record
				recordPK.setXrefId(xref);
				recordPK.setXrefSeq(paddedNextSequence);
				recordPK.setProcessType(processType);
				recordPK.setRoutingType(routing);
				record.setId(recordPK);

				record.setCurrentRouting("N");
				record.setDisplayOrder(displayOrder);
				record.setDetails(routingType.getDisplayName());
				record.setCreationDate(new Timestamp(new Date().getTime()));
				record.setHull("");
				record.setStatus("O");
				record.setActivated("Y");

				// Deactivate proper routings
				if (!initRoutingType.equals(routing)) { // Make sure we do not deactivate the current open routing

					if (processType.equals("P2")) {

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

					} else if (processType.equals("P1")) {

						if (OptionalP1.includes(routing)) {

							// P1 BUDDY CHECK and CONSUMABLE INSERT Optional routings are special cases that
							// depend on leadTrade and butt weld criterias

							if (routing.equals(OptionalP1.BUDDY_CHECK.getRoutingName()) && leadTrade != null
									&& leadTrade.toString().contains("904")) {
								// Must use contains since jsonelement includes double quotes in string.
								System.out.println(routing + " 904 LT case, leave activated.");

							} else if (routing.equals(OptionalP1.CONSUMABLE_INSERT.getRoutingName())
									&& jointType != null && jointType.toString().contains("WB")) {
								System.out.println(routing + " Butt Weld (WB) case, leave activated.");
							} else {
								System.out.println(routing + " deactivated.");
								record.setActivated("N");
							}
						}

						if (!rtType.equals("RT")) { // Comes from client side payload value for rtType

							if (RTsP1.includes(routing)) {
								System.out.println("Deactivating " + routing);
								record.setActivated("N");
							}
						}
					}
				}

				if (initRoutingType.equals(routing)) { // Current open routing after Cut. Set Activated, Open and
														// Current Routing yes
					record.setActivated("Y");
					record.setCurrentRouting("Y");
				}

				// If this routing was PREV'd by the user then we need to set status to P for
				// new sequence and make sure to activate
				if (prevsListForRoutingsSummaryCheck.contains(routing)) {
					record.setStatus("P");
					record.setActivated("Y");
				}

				em.persist(record);
			}

			em.flush();

			// To remove all instances of a particular entity class, including subclasses,
			// completely clear the cache.
			em.getEntityManagerFactory().getCache().evictAll();

		} catch (Throwable e) {
			throw new BadRequestException("Form submitted was improperly formatted.");
		}

	}

}