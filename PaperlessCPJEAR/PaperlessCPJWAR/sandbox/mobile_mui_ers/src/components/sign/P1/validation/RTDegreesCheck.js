import { P1, P1_RT_SHOOTER } from "../../../../Constants";

//CGOLDM-2184  RT Shooter Degrees OQE should be validated
export const validateRTDegrees = (infoCPJDetails, signatureType, processType, routingType, oqeCollections, errorMessages, setSuperuserStop) => {
  let allowProgression = true;

  if (oqeCollections && processType === P1 && routingType === P1_RT_SHOOTER) { //Only run this check on P1 RT SHOOTER

    const infoRTDegreeValue = infoCPJDetails && infoCPJDetails.rtdeg
    const infoRTDegreeInt = infoRTDegreeValue && parseInt(infoRTDegreeValue);

    const rtDegreesRecord = oqeCollections.filter(oqe => oqe.name === "RT_DEGREE");
    const rtDegreesValue = rtDegreesRecord && rtDegreesRecord[0].value && rtDegreesRecord[0].value.trim()
    const rtOQEInt = rtDegreesValue && parseInt(rtDegreesValue);


    // Error messages will be a hard stop. Super user cannot sign.
    // The RT Shooter has RT Deg OQE that should be validated against XREF Info RT_Degree.  Value of RT_Degree in Info of 100 or 360 must match the value in the OQE.  If 60 in Info, then OQE must be 60 or 360.
    if (rtOQEInt !== "") {  //ignore in case OQE is blank string.
      if (rtOQEInt !== infoRTDegreeInt) {

        if (infoRTDegreeInt === 60 && (rtOQEInt === 60 || rtOQEInt === 360)) {
          console.log(`Special Joint Design 60 degree case where 360 OQE is allowed along with 60`)
        }
        else {

          // errorMessages.current.push(`OQE RT Degree ${rtOQEInt} is not valid.  Joint Design RT Degrees is ${infoRTDegreeInt} `)
          errorMessages.current.push(`RT Degree value ${rtOQEInt} does not match Joint Design RT Degree value ${infoRTDegreeInt} . `)
          setSuperuserStop(true);
          allowProgression = false;
        }
      }
    }
  }

  return allowProgression;
};
