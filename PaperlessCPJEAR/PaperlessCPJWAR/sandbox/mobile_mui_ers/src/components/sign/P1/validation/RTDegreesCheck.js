import { P1, P1_RT_VIEWER } from "../../../../Constants";

//CGOLDM-2184  RT Viewer Degrees OQE should be validated
export const validateRTDegrees = (
  infoCPJDetails,
  signatureType,
  processType,
  routingType,
  oqeCollections,
  errorMessages,
  setSuperuserStop
) => {
  let allowProgression = true;

  if (oqeCollections && processType === P1 && routingType === P1_RT_VIEWER) {
    //Only run this check on P1 RT VIEWER

    const infoRTDegreeValue = infoCPJDetails && infoCPJDetails.rtdeg;
    const infoRTDegreeInt = infoRTDegreeValue && parseInt(infoRTDegreeValue);

    const rtDegreesRecord = oqeCollections.filter(
      (oqe) => oqe.name === "RT_DEGREE"
    );
    const rtDegreesValue =
      rtDegreesRecord &&
      rtDegreesRecord[0].value &&
      rtDegreesRecord[0].value.trim();
    const rtOQEInt = rtDegreesValue && parseInt(rtDegreesValue);

    // Error messages will be a hard stop. Super user cannot sign.
    // The RT Viewer has RT Deg OQE that should be validated against XREF Info RT_Degree.
    // Value of RT_Degree in Info of 100 or 360 must match the value in the OQE.  If 60 in Info, then OQE must be 60 or 360.
    // Updated Requirements 4/27/23.  Joint Design Info Degrees value must be greater than or equal to OQE degrees selection value.
    if (rtOQEInt !== "") {
      //ignore in case OQE is blank string.
      if (rtOQEInt < infoRTDegreeInt) {
        // errorMessages.current.push(`OQE RT Degree ${rtOQEInt} is not valid.  Joint Design RT Degrees is ${infoRTDegreeInt} `)
        errorMessages.current.push(
          `RT Degree value ${rtOQEInt} must be greater than or equal to Joint Design RT Degree value ${infoRTDegreeInt} . `
        );
        setSuperuserStop(true);
        allowProgression = false;
        // }
      }
    }
  }

  return allowProgression;
};
