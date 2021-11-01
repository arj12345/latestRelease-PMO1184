import { POLY, POLY_PRE, NQCI, NQCE, POLY_FINAL_ERS_ROUTING } from "../../../Constants";
import nqciChecks from "./NQCIChecks"

// POLY PRE -> ADJACENT_HOTWORK_COMPLETE if N can not go forward
// POLY PRE -> BAY_LEAD_CLEANLINESS in N can not go forward
// POLY PRE -> DEPTH_SAT_FOR_POLY  in N can not go forward
export const signProgressionCheck = (processType, routingType, signOQEData, signatures, errorMessages, warningMessages) => {
  let allowProgression = true;

  if (signOQEData && processType === POLY) {
    // console.log(signOQEData);

    if (routingType === POLY_PRE) {
      signOQEData.map(oqeRecord => {
        console.log(`NAME: ${oqeRecord.id.name} VALUE: ${oqeRecord.value}`)

        if ((oqeRecord.id.name === "ADJACENT_HOTWORK_COMPLETE" ||
          oqeRecord.id.name === "BAY_LEAD_CLEANLINESS" ||
          oqeRecord.id.name === "DEPTH_SAT_FOR_POLY")
          && oqeRecord.value === "NO") {

          allowProgression = false;
          errorMessages.current.push(`Sign progress stopped when ${oqeRecord.id.name} is NO`)
        }
      });
    }

    if (routingType === NQCI) {
      allowProgression = nqciChecks(signatures, signOQEData, errorMessages, warningMessages)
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