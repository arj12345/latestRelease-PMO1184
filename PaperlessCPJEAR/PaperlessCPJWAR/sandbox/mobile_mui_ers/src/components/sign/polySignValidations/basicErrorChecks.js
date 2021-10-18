import { POLY, POLY_PRE } from "../../../Constants";


// POLY PRE -> ADJACENT_HOTWORK_COMPLETE if N can not go forward
// POLY PRE -> BAY_LEAD_CLEANLINESS in N can not go forward
// POLY PRE -> DEPTH_SAT_FOR_POLY  in N can not go forward
export const signProgressionCheck = (processType, routingType, signOQEData, errorMessages) => {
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

  }

  return allowProgression;
};