import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, JFP2, INITIAL_CPJ_ROUTING } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";


export default class FinalP2ERSPackage {
  constructor(
    allCPJSignatures
  ) {
    this.allCPJSignatures = allCPJSignatures;
  }

  getAllSignatures() {
    console.log("**** All CPJ Signatures **************")
    console.log(this.allCPJSignatures)
    debugger
    console.log("********************************")
  }

  //Rev Used – go to last Fitter signoff and find the drawing rev from OQE.
  getRevUsed() {
    //Filter out FIT signature based on Sign or Prev and Not Kicked.
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === "FIT")
    );

    let drawingRev = signature[0].oqes.find(oqe => oqe.id.name.trim() === "DRAWING_REV")
    return drawingRev ? drawingRev.value : "";

  }

  //Filter out TACK signature based on Sign or Prev and Not Kicked.
  //Weld Proc Rev – Motherhood rev.  Go to last Tack signoff and get the motherhood rev.
  getMotherHoodRev() {
    const signatureTACK = this.allCPJSignatures.filter(
      signature => ((signature.signature.signType === "P" || signature.signature.signType === "S") && (signature.signature.kicked !== "K") && signature.signature.routingType === "TACK")
    );

    // const techSheet = signatureTACK[0].oqes.find(oqe => oqe.id.name === "TECH_SHEET")
    let motherHoodRev = signatureTACK[0].oqes.find(oqe => oqe.id.name.trim() === "MOTHERHOOD_REV")

    return motherHoodRev ? motherHoodRev.value : "";

  }

  //For P2 this is defined as the signer of the POST TACK INSP Routing
  //Fitter Badge – find the last Post Tack get the last signer badge.
  getFitterBadge() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === "POST TACK INSP")
    );

    return signature[0] ? signature[0].signature.badge : "";
  }

  //For P2 this is defined as the signer of the POST TACK INSP Routing
  // getFitterBadge() {
  //   const signature = this.allCPJSignatures.filter(
  //     s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === "POST TACK INSP")
  //   );

  //   const badge = signature[0].signature.badge;

  //   return badge ? badge : "";

  // }

  //Root NDT – For P2, write back “5X”.
  getRootNDT() {
    return "5X"
  }

  //Final NDT – For P2, write back “VT”.
  getFinalNDT() {
    return "VT"
  }

  //Final VT NDT – For P2, write back “VT”.
  getFinalVTNDT() {
    return "VT"
  }

  //For P2 this is defined as the signer of the FINAL NDT Routing
  //Final Inspection Badge – Find last routing signature badge for Final NDT.
  getFinalInspectionBadge() {
    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === "FINAL NDT")
    );

    return signature[0] ? signature[0].signature.badge : "?";
  }

  // Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS, or Other).
  //  If shop and Q.P. then value should be K.  If Ship and Q.P. then value should be C (cylinder).  If Groton then S for shop and H for ship.  
  //  If NNS, if ship then value should be R and shop the value should be N.  Remove Other from selection for P2 scenarios.
  // GT 6 – if the distinct welders is more than 6, then the value must be Y otherwise N. 
  getCompletionLocation() {

    let locationCode = "";

    const signature = this.allCPJSignatures.filter(
      s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === "FIT")
    );

    const shipOrShop = signature[0] ? signature[0].oqes.find(oqe => oqe.id.name.trim() === "SHIP_SHOP") : "";
    const location = signature[0] ? signature[0].oqes.find(oqe => oqe.id.name.trim() === "LOCATION") : "";

    debugger
    if (shipOrShop.value === "SHIP JOINT") {
      if (location.value === "GROTON") {
        locationCode = "H";
      }
      else if (location.value === "QP") {
        locationCode = "C"
      }
      else if (location.value === "NNS") {
        locationCode = "R"
      }
    }
    else if (shipOrShop.value === "SHOP JOINT") {
      if (location.value === "GROTON") {
        locationCode = "S";
      }
      else if (location.value === "QP") {
        locationCode = "K"
      }
      else if (location.value === "NNS") {
        locationCode = "N"
      }
    }

    return locationCode;
  }


}


// Rev Used – go to last Fitter signoff and find the drawing rev from OQE.
//Weld Proc Rev – Motherhood rev.  Go to last Tack signoff and get the motherhood rev.
// Fitter Badge – find the last Post Tack get the last signer badge.

//******************* */ Welder Badger (could be more than 6) – all distinct badges of welders.  Rtgs include Tack, Root, Weld Int or Final

// Root NDT – For P2, write back “5X”.
// Final NDT – For P2, write back “VT”.
// Final VT NDT – For P2, write back “VT”.
// Final Inspection Badge – Find last routing signature badge for Final NDT.

// ********NDT Disposition – if Final NDT then use “A”.  But if prior to Cut Chit then “R” if current routing step is Final NDT.  For any other routing use blank.  Note, prior to Cut Chit, need to do a Partial Sign to ERS.  Note Cut Chit results in that other status field as being DEPROGRESSED

// ID OK – Final NDT oqe ID OK value  Y or N

// ID Accessibility – add percent real number to OQE for Final NDT but this does not get written back to ERS.

// NDT Disposition Date – Add new OQE to enter the date when NDT was performed.  Write back that date to ERS.   Final NDT.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)

// Sold Date – date when Final NDT was signed.  (Entered 02/19/2021 but saved as 02/19/21 in Desktop.)

//  ******** Filler Material 1 – for BW this is the consumable insert MIC Number from FIT.  For non-BW, this is the first Filler Mic from TACK routing step.

// Compl Loc – (C or K or S or H or R or N), - fyi we currently have FIT routing 2 OQEs ship or shop (ship joint or shop joint), location (Groton, Q.P., NNS, or Other). If shop and Q.P. then value should be K.  If Ship and Q.P. then value should be C (cylinder).  If Groton then S for shop and H for ship.  If NNS, if ship then value should be R and shop the value should be N.  Remove Other from selection for P2 scenarios.
// GT 6 – if the distinct welders is more than 6, then the value must be Y otherwise N. 
