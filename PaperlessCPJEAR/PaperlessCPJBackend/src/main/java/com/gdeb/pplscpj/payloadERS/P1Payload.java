package com.gdeb.pplscpj.payloadERS;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.EntityManager;

import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldItemJson;
import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldListJson;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;

public class P1Payload extends ERSPayload {
	
	//For P2 this was FINAL NDT, different for P1 and no longer the final routing because of RT routings.  OQE data for this routing still needs to be sent.
	final String FINAL_TYPE_ROUTING = "FINAL LAYER VT";  
	final String RT_SHOOTER = "RT SHOOTER";  
	final String RT_VIEWER = "RT VIEWER";  

	public P1Payload(EntityManager em, List<RoutingSignature> signatureRecords, String jointType, String currentNextJobRouting, String signType) {
		super(em, signatureRecords, jointType, currentNextJobRouting, signType);
	}

	// For P1 CPJ
	// Weld Proc Rev – Motherhood rev. Go to last Tack signoff and get the
	// motherhood rev.
	// Fitter Badge – find the last Post Tack get the last signer badge.
	// Welder Badger (could be more than 6) – all distinct badges of welders. Rtgs
	// include Tack, Root, Weld Int or Final
	// Root NDT – For P2, write back “5X”.  TODO:  ? for P1 there is more than just 5X option.  Do we need to get this from OQE?
	// Final NDT – For P2, write back “VT”.
	// Final VT NDT – For P2, write back “VT”.
	// Final Inspection Badge – Find last routing signature badge for Final NDT.
	// NDT Disposition – if Final NDT then use “A”. But if prior to Cut Chit then
	// “R” if current routing step is Final NDT. For any other routing use blank.
	// Note, prior to Cut Chit, need to do a Partial Sign to ERS. Note Cut Chit
	// results in that other status field as being DEPROGRESSED
	// ID OK – Final NDT oqe ID OK value Y or N
	// ID Accessibility – add percent real number to OQE for Final NDT but this does
	// not get written back to ERS.
	// NDT Disposition Date – Add new OQE to enter the date when NDT was performed.
	// Write back that date to ERS. Final NDT. (Entered 02/19/2021 but saved as
	// 02/19/21 in Desktop.)
	// Sold Date – date when Final NDT was signed. (Entered 02/19/2021 but saved as
	// 02/19/21 in Desktop.)
	// Filler Material 1 – for BW this is the consumable insert MIC Number from FIT.
	// For non-BW, this is the first Filler Mic from TACK routing step.
	// Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing
	// 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS,
	// or Other). If shop and Q.P. then value should be K. If Ship and Q.P. then
	// value should be C (cylinder). If Groton then S for shop and H for ship. If
	// NNS, if ship then value should be R and shop the value should be N. Remove
	// Other from selection for P2 scenarios.
	// GT 6 – if the distinct welders is more than 6, then the value must be Y
	// otherwise N.
	
	//New Rules that were previously blank for P2
	// 17.  MV Badge = 6 digit badge from new CONSUMBLE INSERT routing if available.  If not Butt Weld XREF then this will not apply and return blank
	// 18. RT Deg Act = RT SHOOTER -> RT_DEGREE oqe -> Dropdown 60 or 360 allowed
	// 19. RT Disp = RT VIEWER ->  FINAL_DISPOSITION OQE -> Dropdown A, R, V, B allowed
	// 20. Viewer = RT VIEWER routing 6 digit badge signoff, last valid sign based on chronological order
	// 21 Shooter = RT SHOOTER routing 6 digit badge signoff, last valid sign based on chronological order
	// 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5).  5 defects sent over from 5 different Mobile Defect OQEs
	// 23  Kick Reason = RECORDS REVIEW -> Only from KICK sign and KICK REASON 1 oqe.  last valid kick sign based on chronological order.  Do not worry about “DOC” special condition for now.  If over 10 chars Kick Reason 1 selected truncate to 10 before sending over.
	// 24. Kick Dept 1  = RECORDS REVIEW -> Only from KICK sign and new KICK DEPT 1 oqe will be added along with kick reasons.  last valid kick sign based on chronological order
	// 25. Kick Dept 2 = RECORDS REVIEW -> Only from KICK sign and new KICK DEPT 2  oqe will be added along with kick reasons.  last last valid kick sign based on chronological order

	// //Below only applicable to Cut Chit with Partial sign and not Final Signoff or Crit Data Change
	// 26. Cut Reason = 2 letter/number from Cut for Process Code + Deficiency Code.  Max allowed is 4 chars (e.g.  9 – OTHER, O – OTHER we would send “9O” to Cut Reason)
	// 27. Cut Date = Date when Cut Chit is performed by Mobile.  Format needed is dd/MM/yy
	public CriticalChangeOqeFieldListJson getOQEs() {

		CriticalChangeOqeFieldListJson oqeList = new CriticalChangeOqeFieldListJson();

		List<CriticalChangeOqeFieldItemJson> oqes = new ArrayList<>();

		try {
//		addOQE(oqes, getRevUsed(signatureRecords));  //P1 does not have this OQE
			addOQE(oqes, getMotherHoodRev(signatureRecords));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("MQS ID 1", "MQS ID 1", "T", "", "22", "3"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("MQS ID 2", "MQS ID 2", "T", "", "22", "4"));
			addOQE(oqes, getFitterBadge(signatureRecords));
			addOQE(oqes, getMVBadge(signatureRecords));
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
			addOQE(oqes, getRTDegrees(signatureRecords));
			addOQE(oqes, getSoldDate(signatureRecords));
			addOQE(oqes, getRTDisposition(signatureRecords));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Disp Date", "RT Disp Date", "T", "", "10", "28"));
			addOQE(oqes, getRTViewerBadge(signatureRecords));
			addOQE(oqes, getDefect1(signatureRecords));
			addOQE(oqes, getDefect2(signatureRecords));
			addOQE(oqes, getDefect3(signatureRecords));
			addOQE(oqes, getDefect4(signatureRecords));
			addOQE(oqes, getDefect5(signatureRecords));
			addOQE(oqes, getRTShooterBadge(signatureRecords));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shot 1", "Shot 1", "T", "", "2", "36"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shot 2", "Shot 2", "T", "", "2", "37"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shot 3", "Shot 3", "T", "", "2", "38"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reshoot Badge 1", "Reshoot Badge 1", "T", "", "9", "39"));
			addOQE(oqes,
					new CriticalChangeOqeFieldItemJson("Reshoot Reason 1", "Reshoot Reason 1", "T", "", "1", "40"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reshoot Badge 2", "Reshoot Badge 2", "T", "", "9", "41"));
			addOQE(oqes,
					new CriticalChangeOqeFieldItemJson("Reshoot Reason 2", "Reshoot Reason 2", "T", "", "1", "42"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("GT 2 Reshoots", "GT 2 Reshoots", "T", "", "1", "43"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Grinder Badge", "Grinder Badge", "T", "", "9", "44"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Grinder Req", "Grinder Req", "T", "", "1", "45"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("CC Num", "CC Num", "T", "", "6", "46"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Cut Reason", "Cut Reason", "T", "", "4", "47"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Cut Date", "Cut Date", "T", "", "10", "48"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Kick Reason", "Kick Reason", "T", "", "10", "49"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Kick Dept 1", "Kick Dept 1", "T", "", "3", "50"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Kick Dept 2", "Kick Dept 2", "T", "", "3", "51"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Additional Information", "UserDefinedElem", "F", "", "200",
					"52"));
			addOQE(oqes, new CriticalChangeOqeFieldItemJson("Reject Document", "UserDefinedElem", "F", "", "20", "53"));

			oqeList.setOqeField(oqes);

		} catch (Exception e) {
		}

		return oqeList;
	}

	// 17. MV Badge = 6 digit badge from new CONSUMBLE INSERT routing if available.
	// If not Butt Weld XREF then this will not apply and return blank
	protected CriticalChangeOqeFieldItemJson getMVBadge(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("CONSUMABLE INSERT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("MV Badge", "MV Badge", "T", signature.getBadge(), "9",
						"6");
			}
		}

		return ersOQE;
	}

	protected CriticalChangeOqeFieldItemJson getRootNDT(List<RoutingSignature> signatureRecords) {

//      { labelName: "Root NDT", legacyName: "Root NDT", required: "T", value: finalP2Package.getRootNDT(), length: "2", sequence: "17" },

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();
			//PMO-1184 Drop 3 Changed named from ROOT NDT to ROOT LAYER 5XVT
			if (signature.getRoutingType().equals("ROOT LAYER 5XVT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("NDT_TYPE")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("Root NDT", "Root NDT", "T", value, "2", "17");
					}
				}
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getFinalNDT(List<RoutingSignature> signatureRecords) {

//        { labelName: "Root NDT", legacyName: "Root NDT", required: "T", value: finalP2Package.getRootNDT(), length: "2", sequence: "17" },

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(FINAL_TYPE_ROUTING) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson(FINAL_TYPE_ROUTING, FINAL_TYPE_ROUTING, "T", "VT", "2",
						"18");
			}
		}

		return ersOQE;
	}

	private CriticalChangeOqeFieldItemJson getFinalVTNDT(List<RoutingSignature> signatureRecords) {

//        { labelName: "Root NDT", legacyName: "Root NDT", required: "T", value: finalP2Package.getRootNDT(), length: "2", sequence: "17" },

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();
			//PMO-1184 Drop 3 Changed named from ROOT NDT to ROOT LAYER 5XVT
			if (signature.getRoutingType().equals("ROOT LAYER 5XVT") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Final VT NDT", "Final VT NDT", "T", "VT", "2", "19");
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

			if (signature.getRoutingType().equals(FINAL_TYPE_ROUTING) && (signType.equals("S") || signType.equals("P"))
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

	private CriticalChangeOqeFieldItemJson getFinalInspectionBadge(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(FINAL_TYPE_ROUTING) && (signType.equals("S") || signType.equals("P"))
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

			if (signature.getRoutingType().equals(FINAL_TYPE_ROUTING) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				if (this.signType.equals("Partial") && this.currentNextJobRouting.equals(FINAL_TYPE_ROUTING)) {
					ersOQE = new CriticalChangeOqeFieldItemJson("NDT Disp", "NDT Disp", "T", "R", "1", "21");
				} else if (this.signType.equals("Partial") && !this.currentNextJobRouting.equals(FINAL_TYPE_ROUTING)) {
					ersOQE = new CriticalChangeOqeFieldItemJson("NDT Disp", "NDT Disp", "T", "", "1", "21");
				} else if (this.signType.equals("Sign")) {
					ersOQE = new CriticalChangeOqeFieldItemJson("NDT Disp", "NDT Disp", "A", "", "1", "21");
				}
			}
		}

		return ersOQE;
	}

	protected CriticalChangeOqeFieldItemJson getFinalNDTDispositionDate(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(FINAL_TYPE_ROUTING) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("NDT_DISPOSITION_DATE")) {

						String ndtDispDate = oqe.getValue();
						String ersFormatted = getDesktopDateFormat("yyyy-MM-dd", ndtDispDate);
						ersOQE = new CriticalChangeOqeFieldItemJson("NDT Disp Date", "NDT Disp Date", "T",
								ersFormatted.toString(), "10", "24");

					}
				}
			}
		}

		return ersOQE;
	}

	// 18. RT Deg Act = RT SHOOTER -> RT_DEGREE oqe -> Dropdown 60 or 360 allowed
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Deg Act", "RT Deg Act", "T", "", "3", "25"));
	protected CriticalChangeOqeFieldItemJson getRTDegrees(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals("RT SHOOTER") && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("RT_DEGREE")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("RT Deg Act", "RT Deg Act", "T", value, "3", "25");

					}
				}
			}
		}

		return ersOQE;
	}

	// 20. Viewer = RT VIEWER routing 6 digit badge signoff, last valid sign based
	// on chronological order
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("Viewer", "Viewer", "T", "", "9", "29"));
	private CriticalChangeOqeFieldItemJson getRTViewerBadge(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_VIEWER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Viewer", "Viewer", "T", signature.getBadge(), "9", "29");
			}
		}

		return ersOQE;
	}

	// 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5). 5 defects sent
	// over from 5 different Mobile Defect OQEs
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 1", "RT Defect 1", "T", "", "4", "30"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 2", "RT Defect 2", "T", "", "4", "31"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 3", "RT Defect 3", "T", "", "4", "32"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 4", "RT Defect 4", "T", "", "4", "33"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 5", "RT Defect 5", "T", "", "4", "34"));
	protected CriticalChangeOqeFieldItemJson getDefect1(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_VIEWER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("DEFECT_CODE_1")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("RT Defect 1", "RT Defect 1", "T", value, "4",
								"30");

					}
				}
			}
		}

		return ersOQE;
	}

	// 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5). 5 defects sent
	// over from 5 different Mobile Defect OQEs
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 1", "RT Defect 1", "T", "", "4", "30"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 2", "RT Defect 2", "T", "", "4", "31"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 3", "RT Defect 3", "T", "", "4", "32"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 4", "RT Defect 4", "T", "", "4", "33"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 5", "RT Defect 5", "T", "", "4", "34"));
	protected CriticalChangeOqeFieldItemJson getDefect2(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_VIEWER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("DEFECT_CODE_2")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("RT Defect 2", "RT Defect 2", "T", value, "4",
								"31");

					}
				}
			}
		}

		return ersOQE;
	}

	// 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5). 5 defects sent
	// over from 5 different Mobile Defect OQEs
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 1", "RT Defect 1", "T", "", "4", "30"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 2", "RT Defect 2", "T", "", "4", "31"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 3", "RT Defect 3", "T", "", "4", "32"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 4", "RT Defect 4", "T", "", "4", "33"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 5", "RT Defect 5", "T", "", "4", "34"));
	protected CriticalChangeOqeFieldItemJson getDefect3(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_VIEWER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("DEFECT_CODE_3")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("RT Defect 3", "RT Defect 3", "T", value, "4",
								"32");

					}
				}
			}
		}

		return ersOQE;
	}

	// 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5). 5 defects sent
	// over from 5 different Mobile Defect OQEs
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 1", "RT Defect 1", "T", "", "4", "30"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 2", "RT Defect 2", "T", "", "4", "31"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 3", "RT Defect 3", "T", "", "4", "32"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 4", "RT Defect 4", "T", "", "4", "33"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 5", "RT Defect 5", "T", "", "4", "34"));
	protected CriticalChangeOqeFieldItemJson getDefect4(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_VIEWER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("DEFECT_CODE_4")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("RT Defect 4", "RT Defect 4", "T", value, "4",
								"33");

					}
				}
			}
		}

		return ersOQE;
	}

	// 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5). 5 defects sent
	// over from 5 different Mobile Defect OQEs
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 1", "RT Defect 1", "T", "", "4", "30"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 2", "RT Defect 2", "T", "", "4", "31"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 3", "RT Defect 3", "T", "", "4", "32"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 4", "RT Defect 4", "T", "", "4", "33"));
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Defect 5", "RT Defect 5", "T", "", "4", "34"));
	protected CriticalChangeOqeFieldItemJson getDefect5(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_VIEWER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("DEFECT_CODE_5")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("RT Defect 5", "RT Defect 5", "T", value, "4",
								"34");

					}
				}
			}
		}

		return ersOQE;
	}

	// 19. RT Disp = RT VIEWER -> FINAL_DISPOSITION OQE -> Dropdown A, R, V, B
	// allowed
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("RT Disp", "RT Disp", "T", "", "1", "27"));
	protected CriticalChangeOqeFieldItemJson getRTDisposition(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String routingType = signature.getRoutingType();
			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_VIEWER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {
				List<SignatureOQES> oqes = signature.getOQEs(em);

				for (SignatureOQES oqe : oqes) {
					if (oqe.getName().equals("FINAL_DISPOSITION")) {

						String value = oqe.getValue();
						ersOQE = new CriticalChangeOqeFieldItemJson("RT Disp", "RT Disp", "T", value, "1", "27");

					}
				}
			}
		}

		return ersOQE;
	}

	// 21 Shooter = RT SHOOTER routing 6 digit badge signoff, last valid sign based
	// on chronological order
//	addOQE(oqes, new CriticalChangeOqeFieldItemJson("Shooter", "Shooter", "T", "", "9", "35"));
	private CriticalChangeOqeFieldItemJson getRTShooterBadge(List<RoutingSignature> signatureRecords) {

		CriticalChangeOqeFieldItemJson ersOQE = null;

		for (RoutingSignature signature : signatureRecords) {

			String signType = signature.getSignType();
			String kickFlag = signature.getKicked();

			if (signature.getRoutingType().equals(RT_SHOOTER) && (signType.equals("S") || signType.equals("P"))
					&& kickFlag == null) {

				ersOQE = new CriticalChangeOqeFieldItemJson("Shooter", "Shooter", "T", signature.getBadge(), "9", "35");
			}
		}

		return ersOQE;
	}

}
