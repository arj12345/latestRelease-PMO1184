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

export const plyLayerKindTypeCheck = (signOQEData, errorMessages) => {
  let errorsFound = false;

  //Final check to make sure user didn't try something stupid.  
  // Valid KIND/TYPE Combos
  // 1. PE/HDPE
  // 2. PPC/V
  // 3. SPP/BEAD

  //Each PLY LAYER sign is allowed one kind and one type
  const oqeKIND = signOQEData && signOQEData.filter(oqe => oqe.id.name === 'POLY_KIND')
  const oqeTYPE = signOQEData && signOQEData.filter(oqe => oqe.id.name === 'POLY_TYPE')

  if (oqeKIND && oqeTYPE) {
    const oqeKINDvalue = oqeKIND[0].value
    const oqeTYPEvalue = oqeTYPE[0].value

    oqeKINDvalue === 'PE' && oqeTYPEvalue !== 'HDPE' && errorMessages.current.push(` - When Kind is PE type should be HDPE.  You selected ${oqeKINDvalue}/${oqeTYPEvalue}`) && (errorsFound = true)
    oqeKINDvalue === 'PPC' && oqeTYPEvalue !== 'V' && errorMessages.current.push(` - When Kind is PPC type should be V. You selected ${oqeKINDvalue}/${oqeTYPEvalue}`) && (errorsFound = true)
    oqeKINDvalue === 'SPP' && oqeTYPEvalue !== 'BEAD' && errorMessages.current.push(` - When Kind is SPP type should be BEAD.  You selected ${oqeKINDvalue}/${oqeTYPEvalue}`) && (errorsFound = true)
  }

  return errorsFound;
};