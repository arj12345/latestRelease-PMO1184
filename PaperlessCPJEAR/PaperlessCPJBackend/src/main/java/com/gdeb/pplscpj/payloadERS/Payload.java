package com.gdeb.pplscpj.payloadERS;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import javax.persistence.EntityManager;

import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldItemJson;
import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldListJson;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.google.common.collect.Lists;

public class Payload {

	private EntityManager em;
	private List<RoutingSignature> signatureRecords;
	private String jointType;
	private String currentNextJobRouting;
	private String signType;
	List<String> distinctWelderBadges = new ArrayList<>();

	public Payload(EntityManager em, List<RoutingSignature> signatureRecords, String jointType, String currentNextJobRouting, String signType) {
		this.em = em;
		this.signatureRecords = signatureRecords;
		this.jointType = jointType;
		this.currentNextJobRouting = currentNextJobRouting;
		this.signType = signType;  //Sign or Partial Type of Sign

		this.distinctWelderBadges = getDistinctWelderBadges(signatureRecords);
	}

	//For P2 CPJ
	// Rev Used – go to last Fitter signoff and find the drawing rev from OQE.
	// Weld Proc Rev – Motherhood rev.  Go to last Tack signoff and get the motherhood rev.
	// Fitter Badge – find the last Post Tack get the last signer badge.
	// Welder Badger (could be more than 6) – all distinct badges of welders.  Rtgs include Tack, Root, Weld Int or Final
	// Root NDT – For P2, write back “5X”.
	// Final NDT – For P2, write back “VT”.
	// Final VT NDT – For P2, write back “VT”.
	// Final Inspection Badge – Find last routing signature badge for Final NDT.
	// NDT Disposition – if Final NDT then use “A”.  But if prior to Cut Chit then “R” if current routing step is Final NDT.  For any other routing use blank.  Note, prior to Cut Chit, need to do a Partial Sign to ERS.  Note Cut Chit results in that other status field as being DEPROGRESSED
	// ID OK – Final NDT oqe ID OK value  Y or N
	// ID Accessibility – add percent real number to OQE for Final NDT but this does not get written back to ERS.
	// NDT Disposition Date – Add new OQE to enter the date when NDT was performed.  Write back that date to ERS.   Final NDT.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)
	// Sold Date – date when Final NDT was signed.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)
	// Filler Material 1 – for BW this is the consumable insert MIC Number from FIT.  For non-BW, this is the first Filler Mic from TACK routing step.
	// Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS, or Other). If shop and Q.P. then value should be K.  If Ship and Q.P. then value should be C (cylinder).  If Groton then S for shop and H for ship.  If NNS, if ship then value should be R and shop the value should be N.  Remove Other from selection for P2 scenarios.
	// GT 6 – if the distinct welders is more than 6, then the value must be Y otherwise N. 
	public CriticalChangeOqeFieldListJson getOQEsPayload() {

		CriticalChangeOqeFieldListJson oqeList = new CriticalChangeOqeFieldListJson();

		List<CriticalChangeOqeFieldItemJson> oqes = new ArrayList<>();

		addOQE(oqes, getRevUsed(signatureRecords));
		addOQE(oqes, getMotherHoodRev(signatureRecords));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("MQS ID 1", "MQS ID 1", "T", "", "22", "3"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("MQS ID 2", "MQS ID 2", "T", "", "22", "4"));
		addOQE(oqes, getFitterBadge(signatureRecords));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("MV Badge", "MV Badge", "T", "", "9", "6"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("PT RPR", "PT RPR", "T", "", "1", "7"));
		addOQE(oqes, getCompletionLocation(signatureRecords));
		addOQE(oqes, getFillerMaterial1(signatureRecords));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Welder 1", "Welder 1", "T", getWelderBadge(0), "9", "10"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Welder 2", "Welder 2", "T", getWelderBadge(1), "9", "11"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Welder 3", "Welder 3", "T", getWelderBadge(2), "9", "12"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Welder 4", "Welder 4", "T", getWelderBadge(3), "9", "13"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Welder 5", "Welder 5", "T", getWelderBadge(4), "9", "14"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Welder 6", "Welder 6", "T", getWelderBadge(5), "9", "15"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("GT 6", "GT 6", "T", greaterThanSixWelders(), "1", "16"));
		addOQE(oqes, getRootNDT(signatureRecords));
		addOQE(oqes, getFinalNDT(signatureRecords));
		addOQE(oqes, getFinalVTNDT(signatureRecords));
		addOQE(oqes, getFinalInspectionBadge(signatureRecords));
		addOQE(oqes, getNDTDisp(signatureRecords));
		addOQE(oqes, getFinalIdOk(signatureRecords));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("GTA", "GTA", "T", "", "1", "23"));
		addOQE(oqes, getFinalNDTDispositionDate(signatureRecords));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Deg Act", "RT Deg Act", "T", "", "3", "25"));
		addOQE(oqes, getSoldDate(signatureRecords));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Disp", "RT Disp", "T", "", "1", "27"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Disp Date", "RT Disp Date", "T", "", "10", "28"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Viewer", "Viewer", "T", "", "9", "29"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 1", "RT Defect 1", "T", "", "4", "30"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 2", "RT Defect 2", "T", "", "4", "31"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 3", "RT Defect 3", "T", "", "4", "32"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 4", "RT Defect 4", "T", "", "4", "33"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 5", "RT Defect 5", "T", "", "4", "34"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shooter", "Shooter", "T", "", "9", "35"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shot 1", "Shot 1", "T", "", "2", "36"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shot 2", "Shot 2", "T", "", "2", "37"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shot 3", "Shot 3", "T", "", "2", "38"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reshoot Badge 1", "Reshoot Badge 1", "T", "", "9", "39"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reshoot Reason 1", "Reshoot Reason 1", "T", "", "1", "40"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reshoot Badge 2", "Reshoot Badge 2", "T", "", "9", "41"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reshoot Reason 2", "Reshoot Reason 2", "T", "", "1", "42"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("GT 2 Reshoots", "GT 2 Reshoots", "T", "", "1", "43"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Grinder Badge", "Grinder Badge", "T", "", "9", "44"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Grinder Req", "Grinder Req", "T", "", "1", "45"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("CC Num", "CC Num", "T", "", "6", "46"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Cut Reason", "Cut Reason", "T", "", "4", "47"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Cut Date", "Cut Date", "T", "", "10", "48"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Kick Reason", "Kick Reason", "T", "", "10", "49"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Kick Dept 1", "Kick Dept 1", "T", "", "3", "50"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Kick Dept 2", "Kick Dept 2", "T", "", "3", "51"));
		addOQE(oqes,
				new CriticalChangeOqeFieldItemJson("Additional Information", "UserDefinedElem", "F", "", "200", "52"));
		addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reject Document", "UserDefinedElem", "F", "", "20", "53"));

		oqeList.setOqeField(oqes);

		return oqeList;
	}

	private void addOQE(List<CriticalChangeOqeFieldItemJson> oqes, CriticalChangeOqeFieldItemJson oqeJSON) {
		if (oqeJSON != null) {
			oqes.add(oqeJSON);
		}
	}

	private String getWelderBadge(int welder) {

		String welderBadge = "";

		if (this.distinctWelderBadges != null) {
			int numberOfDistinctWelders = this.distinctWelderBadges.size();

			if (numberOfDistinctWelders > welder) {
				welderBadge = this.distinctWelderBadges.get(welder);
			}
		}

		return welderBadge;
	}

	private String greaterThanSixWelders() {

		String greaterThanSixWelders = "N";

		int numberOfDistinctWelders = this.distinctWelderBadges.size();

		if (numberOfDistinctWelders > 6) {
			greaterThanSixWelders = "Y";
		}

		return greaterThanSixWelders;

	}

	// Welder Badger (could be more than 6) – all distinct badges of welders. Rtgs
	// include Tack, Root, Weld Int or Final
	private List<String> getDistinctWelderBadges(List<RoutingSignature> signatureRecords) {

		List<String> listWithDuplicates = Lists.newArrayList();
//		List<String> listWithoutDuplicates = listWithDuplicates.stream().distinct().collect(Collectors.toList());

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("TACK") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				listWithDuplicates.add(signature.getBadge());
			} else if (signature.getRoutingType().equals("WELD ROOT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				listWithDuplicates.add(signature.getBadge());
			} else if (signature.getRoutingType().equals("WELD INT OR FINAL")
					&& (signType.equals("S") || signType.equals("P")) && kickFlag == null) {
				listWithDuplicates.add(signature.getBadge());
			}

		}

		return listWithDuplicates.stream().distinct().collect(Collectors.toList());

	}

	private CriticalChangeOqeFieldItemJson getFinalNDT(List<RoutingSignature> signatureRecords) {

//	        { labelName: "Root NDT", legacyName: "Root NDT", required: "T", value: finalP2Package.getRootNDT(), length: "2", sequence: "17" },

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("FINAL NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Final NDT", "Final NDT", "T", "VT", "2", "18");
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getFinalVTNDT(List<RoutingSignature> signatureRecords) {

//	        { labelName: "Root NDT", legacyName: "Root NDT", required: "T", value: finalP2Package.getRootNDT(), length: "2", sequence: "17" },

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("ROOT NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Final VT NDT", "Final VT NDT", "T", "VT", "2", "19");
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getRootNDT(List<RoutingSignature> signatureRecords) {

//        { labelName: "Root NDT", legacyName: "Root NDT", required: "T", value: finalP2Package.getRootNDT(), length: "2", sequence: "17" },

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("ROOT NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Root NDT", "Root NDT", "T", "5X", "2", "17");
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getRevUsed(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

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

	private CriticalChangeOqeFieldItemJson getFinalIdOk(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("FINAL NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("ID_OK")) {

						String idOK = oqe.getValue();

						String idOKERSValue = "";

						if (idOK.equals("YES")) {
							idOKERSValue = "Y";
						} else if (idOK.equals("NO")) {
							idOKERSValue = "N";
						}

						ersOQE = new CriticalChangeOqeFieldItemJson("ID OK", "ID OK", "T", idOKERSValue, "1", "22");

						break;
					}
				}

			}

		}

		return ersOQE;

	}

	private CriticalChangeOqeFieldItemJson getMotherHoodRev(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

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

	private CriticalChangeOqeFieldItemJson getFillerMaterial1(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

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

	// Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing
	// 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS,
	// or Other).
	// If shop and Q.P. then value should be K. If Ship and Q.P. then value should
	// be C (cylinder). If Groton then S for shop and H for ship.
	// If NNS, if ship then value should be R and shop the value should be N. Remove
	// Other from selection for P2 scenarios.
	// GT 6 – if the distinct welders is more than 6, then the value must be Y
	// otherwise N.
	private CriticalChangeOqeFieldItemJson getCompletionLocation(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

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

	private CriticalChangeOqeFieldItemJson getFinalInspectionBadge(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("FINAL NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Final Insp Badge", "Final Insp Badge", "T",
						signature.getBadge(), "9", "20");
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getNDTDisp(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("FINAL NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("NDT Disp", "NDT Disp", "T", "R", "1", "21");
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getFitterBadge(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("FIT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Fitter Badge", "Fitter Badge", "T", signature.getBadge(),
						"9", "5");
			}
		}

		return ersOQE;

	}

	private CriticalChangeOqeFieldItemJson getFinalNDTDispositionDate(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("FINAL NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("NDT_DISPOSITION_DATE")) {
						ersOQE = new CriticalChangeOqeFieldItemJson("NDT Disp Date", "NDT Disp Date", "T",
								oqe.getValue(), "10", "24");

					}
				}
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getSoldDate(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			System.out.println("Getting OQES for " + routingType + "  " + signType + " Kicked: " + kickFlag);

			if (signature.getRoutingType().equals("FINAL NDT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Sold Date", "Sold Date", "T", "", "10", "26");

			}
		}

		return ersOQE;
	}

}
