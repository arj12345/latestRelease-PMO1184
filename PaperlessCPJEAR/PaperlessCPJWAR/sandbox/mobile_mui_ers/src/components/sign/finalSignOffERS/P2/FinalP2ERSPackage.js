

import {
  P2_FIT,
  P2_TACK,
  P2_WELDROOT,
  P2_WELDINT_OR_FINAL,
  P2_POSTTACK,
  P2_FINAL_NDT,
  P2_ROOT_NDT,
  FIT_SHIP_SHOP,
  FIT_SHIP_WELD_OQE,
  FIT_SHOP_WELD_OQE,
} from "../../../../Constants"

import { convertToERSMainFrameFormat } from "../../../helpers/cpjUtils";
import FinalERSPackage from "../FinalERSPackage";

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

export default class FinalP2ERSPackage extends FinalERSPackage {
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

  //Rev Used – go to last Fitter signoff and find the drawing rev from OQE.
  getRevUsed() {
    //Filter out FIT signature based on Sign or Prev and Not Kicked.
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_FIT)
    );
    let drawingRev = signature[0] ? signature[0].oqesCollection.find(oqe => oqe.name.trim() === "DRAWING_REV") : "";
    console.log("Drawing Rev: " + drawingRev ? drawingRev.value : "")

    return drawingRev ? drawingRev.value : "";

  }

  //Filter out TACK signature based on Sign or Prev and Not Kicked.
  //Weld Proc Rev – Motherhood rev.  Go to last Tack signoff and get the motherhood rev.
  getMotherHoodRev() {
    const signatureTACK = this.allCPJSignatures.filter(
      signature => ((signature.signature.signType === "P" || signature.signature.signType === "S") && (signature.signature.kicked !== "K") && signature.signature.routingType === P2_TACK)
    );

    let motherHoodRev = signatureTACK[0] && signatureTACK[0].oqesCollection.find(oqe => oqe.name.trim() === "MOTHERHOOD_REV");

    motherHoodRev = motherHoodRev ? motherHoodRev.value : "";

    console.log(`Motherhood Rev: ${motherHoodRev}`)

    return motherHoodRev;
  }

  //Root NDT – For P2, write back “5X”.
  getRootNDT() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_ROOT_NDT)
    );

    return signature[0] ? "5X" : "";
  }

  //Final NDT – For P2, write back “VT”.
  getFinalNDT() {

    return this.signOrPartial === "Sign" ? "VT" : "";
  }

  //Final VT NDT – For P2, write back “VT”.
  getFinalVTNDT() {
    return this.signOrPartial === "Sign" ? "VT" : "";
  }

  // NDT Disposition – if Final NDT then use “A”.  But if prior to Cut Chit then “R” if current routing step is Final NDT.  For any other routing use blank.  Note, prior to Cut Chit, need to do a Partial Sign to ERS.  Note Cut Chit results in that other status field as being DEPROGRESSED
  getNDTDisp(currentRouting) {
    let ndtDisposition = "";
    if (this.signOrPartial === "Partial" && currentRouting === P2_FINAL_NDT) {
      ndtDisposition = "R";
    }
    else if (this.signOrPartial === "Partial" && currentRouting !== P2_FINAL_NDT) {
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
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_FINAL_NDT)
    );

    console.log(signature[0] ? ("Final Inspector Badge: " + signature[0].signature.badge) : "")

    return signature[0] ? signature[0].signature.badge : "";
  }

  getFinalIdOk() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_FINAL_NDT)
    );

    let finalIDOK = signature[0] && signature[0].oqesCollection.find(oqe => oqe.name.trim() === "ID_OK");

    finalIDOK = finalIDOK ? finalIDOK.value : "";

    //ERS only takes in one character.  convert true/false to Y/N 
    finalIDOK === "YES" ? finalIDOK = "Y" : finalIDOK = "N";

    console.log("Final ID OK: " + finalIDOK)

    return finalIDOK;
  }

  //NDT Disposition Date – Add new OQE to enter the date when NDT was performed.  Write back that date to ERS.   Final NDT.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)
  getFinalNDTDispositionDate() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_FINAL_NDT)
    );

    let finalDispositionDate = signature[0] ? signature[0].signature.dateTime : "" 

//    let finalDispositionDate = signature[0] ? signature[0].oqesCollection.find(oqe => oqe.name.trim() === "NDT_DISPOSITION_DATE") : "";

    console.log(finalDispositionDate ? ("Final NDT Disposition Date: " + finalDispositionDate) : "")

    return finalDispositionDate ? convertToERSMainFrameFormat(finalDispositionDate) : ""  //, "NDT_DISPOSITION_DATE") : "";
  }

  getSoldDate() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_FINAL_NDT)
    );

    console.log(signature[0] ? ("Sold Date: " + signature[0].signature.dateTime) : "Sold Date: ")

    return signature[0] ? convertToERSMainFrameFormat(signature[0].signature.dateTime, "ERS_FINAL_SOLD_DATE") : "";
  }



  //Filler Material 1 – for BW this is the consumable insert MIC Number from FIT.  For non-BW, this is the first Filler Mic from TACK routing step.
  getFillerMaterial1() {

    let fillerMaterial1 = "";

    if (this.isJointButtWeld) {
      const fitSignatures = this.allCPJSignatures.filter(
        s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_FIT)
      );

      const insertMIC = fitSignatures[0] && fitSignatures[0].oqesCollection.find(oqe => oqe.name.trim() === "INSERT_MIC");
      fillerMaterial1 = insertMIC ? insertMIC.value : "";
    }
    else {
      const tackSignatures = this.allCPJSignatures.filter(
        s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_TACK)
      );
      let fillerMICRecords = [];

      fillerMICRecords = tackSignatures[0] && tackSignatures[0].oqesCollection && tackSignatures[0].oqesCollection.filter(oqe => oqe.collectionName === "FILLERS_COLLECTION" && oqe.name === "FILLER_MIC");

      //Potentially could be multiple FILLER_MIC values but reqs say get value of first MIC filler record
      fillerMaterial1 = fillerMICRecords && fillerMICRecords[0].value
    }

    console.log("Filler Material 1: " + fillerMaterial1)

    return fillerMaterial1 ? fillerMaterial1 : "???";

  }
}
