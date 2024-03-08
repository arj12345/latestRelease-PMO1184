import { P1, P1_PT_MT_KICK_CORRECTED } from "../../../../Constants";

//CGOLDM-2131  RT Joint and user selected yes to is more welding required and did not enter in a excavation depth oqe value.
export const validateExcavationDepth = (specialConditions, signatureType, processType, routingType, oqeCollections, errorMessages, setSuperuserStop) => {
  let allowProgression = true;

  if (oqeCollections && processType === P1 && routingType === P1_PT_MT_KICK_CORRECTED) { //Only run this check on P1_PT_MT_KICK_CORRECTED

    const weldingRequiredRecord = oqeCollections.filter(oqe => oqe.name === "WELDING_REQUIRED");
    const weldingRequiredValue = weldingRequiredRecord && weldingRequiredRecord[0].value && weldingRequiredRecord[0].value.trim()

    const depthOfExcavationRecord = oqeCollections.filter(oqe => oqe.name === "DEPTH_OF_EXCAVATION");
    const depthOfExcavationValue = depthOfExcavationRecord && depthOfExcavationRecord[0].value && depthOfExcavationRecord[0].value.trim()

    // Error messages will be a hard stop. Super user cannot sign.
    // RT Joint and user selected yes to is more welding required and did not enter in a excavation depth oqe value.
    if (specialConditions.getRTType() === "RT" && weldingRequiredValue === "YES" &&  depthOfExcavationValue === "") {  //ignore in case OQE is blank string.

          errorMessages.current.push(`RT Joint when more welding required requires Depth of Excavation to be entered.`)
          setSuperuserStop(true);
          allowProgression = false;
    }
  }

  return allowProgression;
};
