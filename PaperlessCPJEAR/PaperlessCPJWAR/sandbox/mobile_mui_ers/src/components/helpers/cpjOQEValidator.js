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


//This function is no longer needed as of 10/20/22 once switch to config rules from additional reqs field.  CGOLDM-2019
export const passSpecialCaseCheck = (oqe, hideSpecialOQECases) => {

  let checkPass = true;
  if (oqe.processType === P2 && oqe.routingType === P2_FIT && oqe.oqe === P2_FIT_FRAME_COMP_LVL_CLOCK_OQE) {
    //In the correct OQE special case now check if it is set to hidden
    (hideSpecialOQECases[0] === P2_FIT_FRAME_COMP_LVL_CLOCK_OQE) && (checkPass = false)
  }

  return checkPass;
}

//Function for special kick on ROOT NDT of P2.  If any of the Under Welded Kick Reasons is valid then return true
export const checkForUnderWeldedKickReasons = (oqeCollections) => {

  let underWeldedKickReason = false;

  if (oqeCollections) {
    console.log(oqeCollections);

    oqeCollections.map(oqeRecord => {

      //If there is a value then get the first 2 char code values and trim just in case
      const kickReasonCode = oqeRecord.value && oqeRecord.value.substring(0, 2).trim()
      
      console.log(`NAME: ${oqeRecord.name} VALUE: ${oqeRecord.value} CODE: ${kickReasonCode}`)
      //At least one of the 2 user selected Kick Reasons was 20,21
      if (kickReasonCode === "20" || kickReasonCode === "21") {
        underWeldedKickReason = true;
        console.log(`Under Welded Kick Reason was selected, go to WELD ROOT.  Reason code: ${kickReasonCode}`)
      }
    });
  }

  return underWeldedKickReason;
};