import {P2, P2_FIT, P2_BUDDYCHECK, P2_PRETACK, P2_POSTTACK, P2_ROOT_UNSAT_CORRECTED, P2_UNSAT_CORRECTED, P2_WELDINT_OR_FINAL } from "../../Constants";


//"Actual Wall Thickness" field (as referred to in item 93, should only be visible if the 'Thickness 2/Wall Dmt' = 0 OR Blank
//                label="Thickness 2/ Wall Dmt"
//                {infoCPJDetails.thickness2}
export const hideActualWallThicknessOQE = (oqe, infoCPJDetails) => {

  let hideMe = false;

  if(oqe.processType === P2 && oqe.routingType === P2_FIT && oqe.oqe === "ACTUAL_WALL_DMT" ){
    
    //Always hide unless wall thickness is 0 or blank
    hideMe = true;

    const  wallThickness = infoCPJDetails.thickness2;

    if(!wallThickness || wallThickness == 0 || wallThickness === "" ){
      hideMe = false;
    }
  }

  return hideMe;
}