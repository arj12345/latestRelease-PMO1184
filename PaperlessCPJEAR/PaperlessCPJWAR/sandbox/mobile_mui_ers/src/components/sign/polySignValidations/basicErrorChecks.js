import { POLY, POLY_PRE, NQCI, NQCE, POLY_FINAL_ERS_ROUTING, LEADL6, FINAL_DMG_VT_INSP_L6 } from "../../../Constants";
import nqciChecks from "./NQCIChecks"

// POLY PRE -> ADJACENT_HOTWORK_COMPLETE if N can not go forward
// POLY PRE -> BAY_LEAD_CLEANLINESS in N can not go forward
// POLY PRE -> DEPTH_SAT_FOR_POLY  in N can not go forward
export const signProgressionCheck = (processType, routingType, oqeCollections, signatures, errorMessages, warningMessages) => {
  let allowProgression = true;

  if (oqeCollections && processType === POLY) {
    // console.log(oqeCollections);

    if (routingType === POLY_PRE) {
      oqeCollections.map(oqeRecord => {
        console.log(`NAME: ${oqeRecord.name} VALUE: ${oqeRecord.value}`)

        if ((oqeRecord.name === "ADJACENT_HOTWORK_COMPLETE" ||
          oqeRecord.name === "BAY_LEAD_CLEANLINESS" ||
          oqeRecord.name === "DEPTH_SAT_FOR_POLY")
          && oqeRecord.value === "NO") {

          allowProgression = false;
          errorMessages.current.push(`Sign progress stopped when ${oqeRecord.name} is NO`)
        }
      });
    }

    if (routingType === NQCI) {
      allowProgression = nqciChecks(signatures, oqeCollections, errorMessages, warningMessages)
    }

  }

  return allowProgression;
};

export const allowFinalPOLYSignoff = (processType, routingType, signType, ersRoutings, errorMessages, setSuperuserStop) => {
  let allowFinalSignoff = true;

  if (signType === "S" && processType === POLY && routingType === NQCE //Only check on NQCE for POLY
    && (ersRoutings.length === 1 && ersRoutings[0].operation !== POLY_FINAL_ERS_ROUTING || ersRoutings.length > 1)) {  //Either one routing and not NON WELD or more than one ERS routing found
    allowFinalSignoff = false;
    errorMessages.current.push(`To complete POLY signoff on ${routingType} exactly one ERS routing (${POLY_FINAL_ERS_ROUTING}) must exist in Desktop.`);
    setSuperuserStop(true);
  }

  return allowFinalSignoff;
};

export const plyLayerKindTypeCheck = (oqeCollections, errorMessages) => {
  let errorsFound = false;

  //Final check to make sure user didn't try something stupid.  
  // Valid KIND/TYPE Combos
  // 1. PE/HDPE
  // 2. PPC/V
  // 3. SPP/BEAD

  //Each PLY LAYER sign is allowed one kind and one type
  const oqeKIND = oqeCollections && oqeCollections.filter(oqe => oqe.name === 'POLY_KIND')
  const oqeTYPE = oqeCollections && oqeCollections.filter(oqe => oqe.name === 'POLY_TYPE')

  if (oqeKIND && oqeTYPE) {
    const oqeKINDvalue = oqeKIND[0].value
    const oqeTYPEvalue = oqeTYPE[0].value

    oqeKINDvalue === 'PE' && oqeTYPEvalue !== 'HDPE' && errorMessages.current.push(` - When Kind is PE type should be HDPE.  You selected ${oqeKINDvalue}/${oqeTYPEvalue}`) && (errorsFound = true)
    oqeKINDvalue === 'PPC' && oqeTYPEvalue !== 'V' && errorMessages.current.push(` - When Kind is PPC type should be V. You selected ${oqeKINDvalue}/${oqeTYPEvalue}`) && (errorsFound = true)
    oqeKINDvalue === 'SPP' && oqeTYPEvalue !== 'BEAD' && errorMessages.current.push(` - When Kind is SPP type should be BEAD.  You selected ${oqeKINDvalue}/${oqeTYPEvalue}`) && (errorsFound = true)
  }

  return errorsFound;
};


// R/B (Y/N) – (only applicable for C4 from secondary id) only for retainer bar  R/B
// <.03 Gap (Y/N)  (only applicable for C4 from secondary id)  = GAP
// Fit Gap (Y/N) (only applicable for F4 from secondary id) = FIT_GAP
// Requirements updated 4/25/22 for special F4 scenario 
// CGOLDM-1969.  Special Scenario for F4 Joint hide/show enable/disabling features
// 2. For Final Damage VT Inspection step of an L6 process:
// When Calk Joints on Three Sides (C4 on 3 joints) and then the Fourth joint is an F4:
// For the fourth joint, should show Less than 0.03 gap OQE to the F4 signoff (yes or no).
// If the answer to the 0.03 gap yes or no is No then the next question should be "Fit Gap Per Drawing?" (yes or no). If the answer to that question is Yes, then it is ok. (Need validation that the answer must be Yes for the per drawing question.)
export const leadL6SignProgressionCheck = (processType, routingType, oqeCollections, errorMessages, warningMessages) => {
  let allowProgression = true;

  if (processType === LEADL6) {

    if (routingType === FINAL_DMG_VT_INSP_L6) {

      const gapLessPoint03OQEs = oqeCollections && oqeCollections.filter(oqe => oqe.name.startsWith("GAP"))

      gapLessPoint03OQEs && gapLessPoint03OQEs.map(gapOQE => {
        if (gapOQE.value === "YES") {
          //User selected YES for <.03 oqe now make sure FIT_GAP_PER_DRAWING is also YES
          const fitGapeOQE = oqeCollections && oqeCollections.filter(oqe => oqe.name.startsWith(`FIT_GAP_PER_DRAWING_${gapOQE.id.counter1}`))
          
          if (fitGapeOQE.length > 0 && fitGapeOQE[0].value === "NO") {

            allowProgression = false;
            errorMessages.current.push(`Sign progress stopped when ${fitGapeOQE[0].name} is NO`)
          }

        }
      })
    }
  }

  return allowProgression;
};