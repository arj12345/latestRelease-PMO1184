

import {
    P1_FIT,
    P1_CONSUMABLE_INSERT,
    P1_TACK,
    P1_WELDROOT,
    P1_WELDINT_OR_FINAL,
    P1_POSTTACK,
    P1_ROOT_NDT,
    P1_FINAL_LAYER_VT,
    P1_RT_SHOOTER,
    P1_RT_VIEWER,
    P1_RECORDS_REVIEW,
    FIT_SHIP_SHOP,
    FIT_SHIP_WELD_OQE,
    FIT_SHOP_WELD_OQE,
    P1_FINAL_PT_MT_INSP
} from '../../../../Constants';

import { convertToERSMainFrameFormat } from "../../../helpers/cpjUtils";
import FinalERSPackage from "../FinalERSPackage";

const getBadge = (routing, allCPJSignatures) => {
  const signature = allCPJSignatures.filter(s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === routing));

  //If there are multiple valid signs or prev signatures criteria is to get badge value from last good sign
  const numberOfValidSigns = signature && signature.length

  //If a signature is found on routing then return badge # else return empty string as part of 52 required oqes
  const badge = numberOfValidSigns && signature[numberOfValidSigns-1] ? signature[numberOfValidSigns-1].signature.badge : ""

  console.log(`${routing} Badge: ${badge}`)

  return badge;
}

//For Sign of Prev Signatures
//One Routing and One OQE returns the value else returns empty string.
const getOQEValue = (routing, oqeID, allCPJSignatures) => {
  const signature = allCPJSignatures.filter(s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === routing));

  //If there are multiple valid signs or prev signatures criteria is to get OQE value from last good sign
  const numberOfValidSigns = signature && signature.length
  
  let oqeValue = numberOfValidSigns && signature[numberOfValidSigns-1] && signature[numberOfValidSigns-1].oqesCollection.find(oqe => oqe.name.trim() === oqeID)

  oqeValue = oqeValue ? oqeValue.value : "";

  console.log(`${oqeID} : ${oqeValue}`)

  return oqeValue;
}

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

export default class FinalP1ERSPackage extends FinalERSPackage {
  constructor(
    allCPJSignatures,
    isJointButtWeld,
    signOrPartial
  ) {
    super(
      allCPJSignatures,
      isJointButtWeld,
      signOrPartial
    )
  }

  getAllSignatures() {
    console.log("**** All CPJ Signatures **************")
    console.log(this.allCPJSignatures)
    console.log("********************************")
  }


  //Filter out TACK signature based on Sign or Prev and Not Kicked.
  //Weld Proc Rev – Motherhood rev.  Go to last Tack signoff and get the motherhood rev.
  getMotherHoodRev() {
    const signatureWeldIntOrFinal = this.allCPJSignatures.filter(
      signature => ((signature.signature.signType === "P" || signature.signature.signType === "S") && (signature.signature.kicked !== "K") && signature.signature.routingType === P1_WELDINT_OR_FINAL)
    );

    const weldIntOrFinalSignCount = signatureWeldIntOrFinal && signatureWeldIntOrFinal.length;

    let motherHoodRev;

    if (weldIntOrFinalSignCount > 0) {
      motherHoodRev = signatureWeldIntOrFinal[weldIntOrFinalSignCount - 1].oqesCollection.find(oqe => oqe.name.trim() === "MOTHERHOOD_REV");
    }
    else {  //No Weld Int or Final Records found so get Motherhood Rev from TACK routing if available
      const signatureTACK = this.allCPJSignatures.filter(
        signature => ((signature.signature.signType === "P" || signature.signature.signType === "S") && (signature.signature.kicked !== "K") && signature.signature.routingType === P1_TACK)
      );
      motherHoodRev = signatureTACK[0] && signatureTACK[0].oqesCollection.find(oqe => oqe.name.trim() === "MOTHERHOOD_REV");
    }

    motherHoodRev = motherHoodRev ? motherHoodRev.value : "";

    console.log(`Motherhood Rev: ${motherHoodRev}`)

    return motherHoodRev;
  }

  //Root NDT – For P1, write back OQE value for NDT_TYPE recorded
  getRootNDT() {
    return getOQEValue(P1_ROOT_NDT, "NDT_TYPE", this.allCPJSignatures);
  }

  //Final NDT – For P2, write back “VT”.
  getFinalNDT() {

    return this.signOrPartial === "Sign" ? "VT" : "";
  }

  //Final VT NDT – For P2, write back “VT”.
  getFinalVTNDT() {
    return this.signOrPartial === "Sign" ? "VT" : "";
  }

  //PT RPR = number of kick signatures for current xref seq on FINAL PT MT INSP routings, send 0 if no signatures found
  getPT_RPR() {
    let count = 0
    const signatures = this.allCPJSignatures.filter(
      s => (s.signature.signType === "K" && s.signature.routingType === P1_FINAL_PT_MT_INSP)
    );

    if(signatures && signatures.length > 0){
      count = signatures.length
    }

    return count
  }

  //MQS ID 1 = FIT routing sign or prev, part 1 MIC OQE
  getMQSID1 () {
    return getOQEValue(P1_FIT, "PART_1_MIC", this.allCPJSignatures);
  }

  //MQS ID 2 = FIT routing sign or prev, part 2 MIC OQE
  getMQSID2 () {
    return getOQEValue(P1_FIT, "PART_2_MIC", this.allCPJSignatures);
  }

  //Shot 1 = number of stations oqe from RT SHOOTER sign or prev
  getShot1 () {
    return getOQEValue(P1_RT_SHOOTER, "NUM_STATIONS", this.allCPJSignatures);
  }

  // NDT Disposition – if Final NDT then use “A”.  But if prior to Cut Chit then “R” if current routing step is Final NDT.  For any other routing use blank.  Note, prior to Cut Chit, need to do a Partial Sign to ERS.  Note Cut Chit results in that other status field as being DEPROGRESSED
  getNDTDisp(currentRouting) {
    let ndtDisposition = "";
    if (this.signOrPartial === "Partial" && currentRouting === P1_FINAL_LAYER_VT) {
      ndtDisposition = "R";
    }
    else if (this.signOrPartial === "Partial" && currentRouting !== P1_FINAL_LAYER_VT) {
      ndtDisposition = "";
    }
    else {
      ndtDisposition = "A";
    }

    return ndtDisposition;
  }

  //For P2 this is defined as the signer of the FINAL NDT Routing
  //Final Inspection Badge – Find last routing signature badge for Final NDT.
  getFinalInspectionBadge() {
    return getBadge(P1_FINAL_LAYER_VT, this.allCPJSignatures);
  }

  getFinalIdOk() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_FINAL_LAYER_VT)
    );

    let finalIDOK = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "ID_OK");

    if (finalIDOK) {  //Signature Found and OQE value found then convert to Y or N
      finalIDOK = finalIDOK && finalIDOK.value;

      //ERS only takes in one character.  convert true/false to Y/N 
      finalIDOK === "YES" ? finalIDOK = "Y" : finalIDOK = "N";

    }
    else {  //return blank string as part of 52 
      finalIDOK = "";
    }

    console.log("Final ID OK: " + finalIDOK)

    return finalIDOK;
  }

  //NDT Disposition Date – Add new OQE to enter the date when NDT was performed.  Write back that date to ERS.   Final NDT.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)
  getFinalNDTDispositionDate() {
    let signature

    const PTsignature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_FINAL_PT_MT_INSP)
    );

    // if we have a final PT MT insp sign, this date takes priority over the final layer vt
    if(PTsignature && PTsignature.length > 0){
      signature = PTsignature
    }
    // else grab the final layer VT sign and get the date from when that signature was performed
    else{
      signature = this.allCPJSignatures.filter(
        s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_FINAL_LAYER_VT)
      );
    }

    let finalDispositionDate = signature[0] ? signature[0].signature.dateTime : "" //.find(oqe => oqe.name.trim() === "NDT_DISPOSITION_DATE") : "";

    console.log(finalDispositionDate ? ("Final NDT Disposition Date: " + finalDispositionDate) : "Final NDT Disposition Date: ")

    return finalDispositionDate ? convertToERSMainFrameFormat(finalDispositionDate) : "" //, "NDT_DISPOSITION_DATE") : ""; // dont need to pass in NDT DISPOSITION DATE field here anymore if we are getting sign date instead of oqe
  }

  getSoldDate() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_RECORDS_REVIEW)
    );

    console.log(signature[0] ? ("Sold Date: " + signature[0].signature.dateTime) : "Sold Date: ")

    return signature[0] ? convertToERSMainFrameFormat(signature[0].signature.dateTime, "ERS_FINAL_SOLD_DATE") : "";
  }



  //Filler Material 1 – for BW this is the consumable insert MIC Number from FIT.  For non-BW, this is the first Filler Mic from TACK routing step.
  getFillerMaterial1() {

    let fillerMaterial1 = "";

    if (this.isJointButtWeld) {
      const fitSignatures = this.allCPJSignatures.filter(
        s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_CONSUMABLE_INSERT)
      );

      const insertMIC = fitSignatures[0] && fitSignatures[0].oqesCollection.find(oqe => oqe.name.trim() === "INSERT_MIC");
      fillerMaterial1 = insertMIC ? insertMIC.value : "";
    }
    else {
      const tackSignatures = this.allCPJSignatures.filter(
        s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_TACK)
      );
      let fillerMICRecords = [];

      fillerMICRecords = tackSignatures[0] && tackSignatures[0].oqesCollection && tackSignatures[0].oqesCollection.filter(oqe => oqe.collectionName === "FILLERS_COLLECTION" && oqe.name === "FILLER_MIC");

      //Potentially could be multiple FILLER_MIC values but reqs say get value of first MIC filler record
      fillerMaterial1 = fillerMICRecords && fillerMICRecords[0].value
    }
    console.log("Filler Material 1: " + fillerMaterial1)

    return fillerMaterial1 ? fillerMaterial1 : "";

  }

  // 17.  MV Badge = 6 digit badge from new CONSUMBLE INSERT routing if available.  If not Butt Weld XREF then this will not apply and return blank
  getMVBadge() {
    return getBadge(P1_CONSUMABLE_INSERT, this.allCPJSignatures);
  }

  // 18. RT Deg Act = RT SHOOTER -> RT_DEGREE oqe -> Dropdown 60 or 360 allowed
  getRTDegrees() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_RT_SHOOTER)
    );

    let rtDegrees = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "RT_DEGREE")

    rtDegrees = rtDegrees ? rtDegrees.value : "";

    console.log("RT Degrees: " + rtDegrees)

    return rtDegrees;

  }

  // 19. RT Disp = RT VIEWER ->  FINAL_DISPOSITION OQE -> Dropdown A, R, V, B allowed
  getRTDisposition() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P1_RT_VIEWER)
    );

    let rtFinalDisp = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "FINAL_DISPOSITION")

    rtFinalDisp = rtFinalDisp ? rtFinalDisp.value : "";

    console.log("RT Final Disposition: " + rtFinalDisp)

    return rtFinalDisp;

  }

  // 20. Viewer = RT VIEWER routing 6 digit badge signoff, last valid sign based on chronological order
  getRTViewerBadge() {
    return getBadge(P1_RT_VIEWER, this.allCPJSignatures);
  }

  // 21 Shooter = RT SHOOTER routing 6 digit badge signoff, last valid sign based on chronological order
  getRTShooterBadge() {
    return getBadge(P1_RT_SHOOTER, this.allCPJSignatures);
  }


  // 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5).  5 defects sent over from 5 different Mobile Defect OQEs
  getDefect1() {
    return getOQEValue(P1_RT_VIEWER, "DEFECT_CODE_1", this.allCPJSignatures);
  }

  // 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5).  5 defects sent over from 5 different Mobile Defect OQEs
  getDefect2() {
    return getOQEValue(P1_RT_VIEWER, "DEFECT_CODE_2", this.allCPJSignatures);
  }

  // 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5).  5 defects sent over from 5 different Mobile Defect OQEs
  getDefect3() {
    return getOQEValue(P1_RT_VIEWER, "DEFECT_CODE_3", this.allCPJSignatures);
  }

  // 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5).  5 defects sent over from 5 different Mobile Defect OQEs
  getDefect4() {
    return getOQEValue(P1_RT_VIEWER, "DEFECT_CODE_4", this.allCPJSignatures);
  }

  // 22 RT Defect (1 – 5) = RT VIEWER -> DEFECT_CODE_ ( 1 – 5).  5 defects sent over from 5 different Mobile Defect OQEs
  getDefect5() {
    return getOQEValue(P1_RT_VIEWER, "DEFECT_CODE_5", this.allCPJSignatures);
  }


  // 23  Kick Reason = RECORDS REVIEW -> Only from KICK sign and KICK REASON 1 oqe.  last valid kick sign based on chronological order.  Do not worry about “DOC” special condition for now.  If over 10 chars Kick Reason 1 selected truncate to 10 before sending over.
  getKickReason() {
    const signature = this.allCPJSignatures.filter(s => (s.signature.kicked === "K") && (s.signature.routingType === P1_RECORDS_REVIEW));

    let oqeValue = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "KICKREASON1")

    oqeValue = oqeValue ? oqeValue.value : "";

    console.log(`Kick Reason 1: ${oqeValue}`)

    return oqeValue;
  }

  // 24. Kick Dept 1  = RECORDS REVIEW -> Only from KICK sign and new KICK DEPT 1 oqe will be added along with kick reasons.  last valid kick sign based on chronological order
  getKickDept1() {
    const signature = this.allCPJSignatures.filter(s => (s.signature.kicked === "K") && (s.signature.routingType === P1_RECORDS_REVIEW));

    let oqeValue = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "KICK_DEPT_1")

    oqeValue = oqeValue ? oqeValue.value : "";

    console.log(`Kick Dept 1: ${oqeValue}`)

    return oqeValue;
  }

  // 25. Kick Dept 2 = RECORDS REVIEW -> Only from KICK sign and new KICK DEPT 2  oqe will be added along with kick reasons.  last last valid kick sign based on chronological order
  getKickDept2() {
    const signature = this.allCPJSignatures.filter(s => (s.signature.kicked === "K") && (s.signature.routingType === P1_RECORDS_REVIEW));

    let oqeValue = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "KICK_DEPT_2")

    oqeValue = oqeValue ? oqeValue.value : "";

    console.log(`Kick Dept 2: ${oqeValue}`)

    return oqeValue;
  }

  //Below only applicable to Cut Chit with Partial sign and not Final Signoff or Crit Data Change
  // 26. Cut Reason = 2 letter/number from Cut for Process Code + Deficiency Code.  Max allowed is 4 chars (e.g.  9 – OTHER, O – OTHER we would send “9O” to Cut Reason)
  getCutReason() {
    // const signature = this.allCPJSignatures.filter(s => (s.signature.kicked === "K") && s.signature.routingType === P1_RECORDS_REVIEW);

    // let oqeValue = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "KICK_DEPT_2")

    // oqeValue = oqeValue ? oqeValue.value : "";


    return "NA";  //TODO CGOLDM-2218
  }

  //Below only applicable to Cut Chit with Partial sign and not Final Signoff or Crit Data Change
  // 27. Cut Date = Date when Cut Chit is performed by Mobile.Format needed is dd / MM / yy
  getCutDate() {
    const currentDate = new Date();
    const convertedDate = convertToERSMainFrameFormat(currentDate, "CUT_CHIT");
    console.log(`Cut Date: ${convertedDate}`)
    return convertedDate;  //TODO CGOLDM-2218
  }




}
