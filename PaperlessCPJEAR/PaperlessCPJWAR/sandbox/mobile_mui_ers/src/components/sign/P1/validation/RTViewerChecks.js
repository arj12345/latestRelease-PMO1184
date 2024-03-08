import { P1, P1_RT_VIEWER } from "../../../../Constants";

export const validateShotQualitySAT = (signatureType, processType, routingType, oqeCollections, errorMessages, setSuperuserStop) => {
  let allowProgression = true;

  const STANDARD_KICK = "Kick";
  const STANDARD_SIGN = "SAT";

  if (oqeCollections && processType === P1 && routingType === P1_RT_VIEWER && (signatureType === STANDARD_SIGN)) { //Only run this check on P1 RT VIEWER

    const rtShotQualitySat = oqeCollections.filter(oqe => oqe.name === "SHOT_QUAL_SAT");
    const rtShotQualitySatValue = rtShotQualitySat && rtShotQualitySat[0].value && rtShotQualitySat[0].value.trim()
    console.log(`RT SHOT Quality SAT: ${rtShotQualitySatValue}`)

    if (rtShotQualitySatValue === "NO") {

      errorMessages.current.push(`A Kick sign must be done if RT Shot Quality is not SAT.`)
      allowProgression = false;
      setSuperuserStop(true);
    }
  }

  return allowProgression;
};
