package com.gdeb.pplscpj.payloadERS;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

import javax.persistence.EntityManager;

import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldItemJson;
import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldListJson;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.google.common.collect.Lists;

public abstract class ERSPayload {

	protected EntityManager em;
	protected List<RoutingSignature> signatureRecords;
	protected String jointType;
	protected String currentNextJobRouting;
	protected String signType;
	List<String> distinctWelderBadges = Lists.newArrayList();

	public ERSPayload(EntityManager em, List<RoutingSignature> signatureRecords, String jointType,
			String currentNextJobRouting, String signType) {
		this.em = em;
		this.signatureRecords = signatureRecords;
		this.jointType = jointType;
		this.currentNextJobRouting = currentNextJobRouting;
		this.signType = signType; // Sign or Partial Type of Sign

		this.distinctWelderBadges = getDistinctWelderBadges(signatureRecords);
	}

	public abstract CriticalChangeOqeFieldListJson getOQEs();

	protected void addOQE(List<CriticalChangeOqeFieldItemJson> oqes, CriticalChangeOqeFieldItemJson oqeJSON) {
		if (oqeJSON != null) {
			oqes.add(oqeJSON);
		}
	}

	protected String getWelderBadge(int welder) {

		String welderBadge = "";

		if (this.distinctWelderBadges != null) {
			int numberOfDistinctWelders = this.distinctWelderBadges.size();

			if (numberOfDistinctWelders > welder) {
				welderBadge = this.distinctWelderBadges.get(welder);
			}
		}

		return welderBadge;
	}

	protected String greaterThanSixWelders() {

		String greaterThanSixWelders = "N";

		int numberOfDistinctWelders = this.distinctWelderBadges.size();

		if (numberOfDistinctWelders > 6) {
			greaterThanSixWelders = "Y";
		}

		return greaterThanSixWelders;

	}

	// Welder Badger (could be more than 6) – all distinct badges of welders. Rtgs
	// include Tack, Root, Weld Int or Final
	protected List<String> getDistinctWelderBadges(List<RoutingSignature> signatureRecords) {

		List<String> listWithDuplicates = Lists.newArrayList();
//		List<String> listWithoutDuplicates = listWithDuplicates.stream().distinct().collect(Collectors.toList());

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("TACK") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				listWithDuplicates.add(signature.getBadge());
				//PMO-1184 Drop 3 Changed named from WELD ROOT to WELD ROOT LAYER
			} else if (signature.getRoutingType().equals("WELD ROOT LAYER") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				listWithDuplicates.add(signature.getBadge());
				//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
			} else if (signature.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")
					&& (signType.equals("S") || signType.equals("P")) && kickFlag == null) {
				listWithDuplicates.add(signature.getBadge());
			}

		}

		return listWithDuplicates.stream().distinct().collect(Collectors.toList());

	}

	protected CriticalChangeOqeFieldItemJson getRevUsed(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("FIT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("DRAWING_REV")) {
						ersOQE = new CriticalChangeOqeFieldItemJson("Rev Used", "Rev Used", "T", oqe.getValue(), "3",
								"1");

					}
				}
			}
		}

		return ersOQE;

	}

	protected CriticalChangeOqeFieldItemJson getMotherHoodRev(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("TACK") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("MOTHERHOOD_REV")) {
						ersOQE = new CriticalChangeOqeFieldItemJson("Weld Proc Rev", "Weld Proc Rev", "T",
								oqe.getValue(), "2", "2");

					}
				}

			}

		}

		return ersOQE;

	}

	protected CriticalChangeOqeFieldItemJson getFitterBadge(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("FIT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Fitter Badge", "Fitter Badge", "T", signature.getBadge(),
						"9", "5");
			}
		}

		return ersOQE;
	}

	// Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing
	// 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS,
	// or Other).
	// If shop and Q.P. then value should be K. If Ship and Q.P. then value should
	// be C (cylinder). If Groton then S for shop and H for ship.
	// If NNS, if ship then value should be R and shop the value should be N. Remove
	// Other from selection for P2 scenarios.
	// GT 6 – if the distinct welders is more than 6, then the value must be Y
	// otherwise N.
	protected CriticalChangeOqeFieldItemJson getCompletionLocation(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("FIT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				String locationCode = "";
				String shipOrShop = "";
				String location = "";

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("SHIP_SHOP")) {
						shipOrShop = oqe.getValue();
					}
					if (oqe.getName().equals("LOCATION")) {
						location = oqe.getValue();
					}
				}

				if (shipOrShop.equals("SHIP JOINT")) {

					if (location.equals("GROTON")) {
						locationCode = "H";
					} else if (location.equals("QP")) {
						locationCode = "C";
					} else if (location.equals("NNS")) {
						locationCode = "R";
					}

				} else if (shipOrShop.equals("SHOP JOINT")) {
					if (location.equals("GROTON")) {
						locationCode = "S";
					} else if (location.equals("QP")) {
						locationCode = "K";
					} else if (location.equals("NNS")) {
						locationCode = "N";
					}
				}

				ersOQE = new CriticalChangeOqeFieldItemJson("Compl Loc", "Compl Loc", "T", locationCode, "1", "8");

			}

		}

		return ersOQE;
	}

	protected CriticalChangeOqeFieldItemJson getFillerMaterial1(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

//			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (jointType.equals("WB")) {
				if (signature.getRoutingType().equals("FIT") && (signType.equals("S") || signType.equals("P"))
						&& kickFlag == null) {
					List<SignatureOQES> oqes = signature.getOQEs(em);

					for (SignatureOQES oqe : oqes) {
						if (oqe.getName().equals("INSERT_MIC")) {

							ersOQE = new CriticalChangeOqeFieldItemJson("Filler Material 1", "Filler Material 1", "T",
									oqe.getValue(), "22", "9");

						}
					}

				}
			} else { // XREF is not a BUTT WELD get filler material from TACK routing
				if (signature.getRoutingType().equals("TACK") && (signType.equals("S") || signType.equals("P"))
						&& kickFlag == null) {
					List<SignatureOQES> oqes = signature.getOQEs(em);

					for (SignatureOQES oqe : oqes) {
						if (oqe.getCollectionName().equals("FILLERS_COLLECTION")
								&& oqe.getName().equals("FILLER_MIC")) {

							ersOQE = new CriticalChangeOqeFieldItemJson("Filler Material 1", "Filler Material 1", "T",
									oqe.getValue(), "22", "9");

						}
					}
				}
			}

		}

		return ersOQE;

	}

	protected String getDesktopDateFormat(String mobileDateFormat, String mobileDate) {

		String newFormattedDate = "";

		final DateTimeFormatter MOBILE_DATE_FORMAT = DateTimeFormatter.ofPattern(mobileDateFormat);
		final DateTimeFormatter DESKTOP_DATE_FORMAT = DateTimeFormatter.ofPattern("MM/dd/yy");
		try {
			LocalDate date = LocalDate.parse(mobileDate, MOBILE_DATE_FORMAT);
			newFormattedDate = date.format(DESKTOP_DATE_FORMAT);
		} catch (Exception e) {
		}

		return newFormattedDate;
	}

	protected CriticalChangeOqeFieldItemJson getSoldDate(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			//PMO-1184 DROP 3 FINAL NDT name changed to FINAL LAYER VT
			if (signature.getRoutingType().equals("FINAL LAYER VT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Sold Date", "Sold Date", "T", "", "10", "26");

			}
		}

		return ersOQE;
	}

}
