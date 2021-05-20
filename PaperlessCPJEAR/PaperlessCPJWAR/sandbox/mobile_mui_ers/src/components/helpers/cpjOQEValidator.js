import { P2, P2_FIT, P2_BUDDYCHECK, P2_PRETACK, P2_POSTTACK, P2_ROOT_UNSAT_CORRECTED, P2_UNSAT_CORRECTED, P2_WELDINT_OR_FINAL, P2_FIT_FRAME_COMP_LVL_CLOCK_OQE } from "../../Constants";


//"Actual Wall Thickness" field (as referred to in item 93, should only be visible if the 'Thickness 2/Wall Dmt' = 0 OR Blank
//                label="Thickness 2/ Wall Dmt"
//                {infoCPJDetails.thickness2}
export const hideOQEs = (oqe, infoCPJDetails) => {
  debugger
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