import { P2, P2_FIT, P2_BUDDYCHECK, P2_PRETACK, P2_POSTTACK, P2_ROOT_UNSAT_CORRECTED, P2_UNSAT_CORRECTED, P2_WELDINT_OR_FINAL, P2_FIT_FRAME_COMP_LVL_CLOCK_OQE } from "../../Constants";


//"Actual Wall Thickness" field (as referred to in item 93, should only be visible if the 'Thickness 2/Wall Dmt' = 0 OR Blank
//                label="Thickness 2/ Wall Dmt"
//                {infoCPJDetails.thickness2}
export const hideOQEs = (oqe, infoCPJDetails) => {
  let hideMe = false;

  if (oqe.processType === P2 && oqe.routingType === P2_FIT) {
    if (oqe.oqe === "ACTUAL_WALL_THICK") {
      //Always hide unless wall thickness is 0 or blank
      hideMe = true;

      const wallThickness = infoCPJDetails.thickness2;

      if (!wallThickness || wallThickness == 0 || wallThickness === "") {
        hideMe = false;
      }
    }
    else if (oqe.oqe === "ACTUAL_DIMENSION" && infoCPJDetails.jointType !== "WS") {
      hideMe = true
    }

  }

  return hideMe;
}

export const passSpecialCaseCheck = (oqe, hideSpecialOQECases) => {

  let checkPass = true;
  if (oqe.processType === P2 && oqe.routingType === P2_FIT && oqe.oqe === P2_FIT_FRAME_COMP_LVL_CLOCK_OQE) {
    //In the correct OQE special case now check if it is set to hidden
    (hideSpecialOQECases[0] === P2_FIT_FRAME_COMP_LVL_CLOCK_OQE) && (checkPass = false)
  }

  return checkPass;
}

//Function for kick and on ROOT NDT of P2.  If any of the Under Welded Kick Reasons is valid then return true
export const checkForUnderWeldedKickReasons = (cpjSignOQEData) => {

  let underWeldedKickReason = false;

  if (cpjSignOQEData) {
    console.log(cpjSignOQEData);

    cpjSignOQEData.map(oqeRecord => {

      //If there is a value then get the first 2 char code values and trim just in case
      const kickReasonCode = oqeRecord.value && oqeRecord.value.substring(0, 2).trim()
      
      console.log(`NAME: ${oqeRecord.id.name} VALUE: ${oqeRecord.value} CODE: ${kickReasonCode}`)

      //At least one of the 3 user selected Kick Reasons was 20,21,22
      if (kickReasonCode === "20" || kickReasonCode === "21" || kickReasonCode === "22") {
        underWeldedKickReason = true;
        console.log(`Under Welded Kick Reason was selected, go to WELD ROOT.  Reason code: ${kickReasonCode}`)
      }
    });
  }

  return underWeldedKickReason;
};