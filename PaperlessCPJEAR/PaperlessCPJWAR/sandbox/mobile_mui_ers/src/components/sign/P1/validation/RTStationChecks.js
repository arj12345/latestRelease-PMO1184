import { P1, P1_RT_VIEWER } from "../../../../Constants";

const atLeastOneStationRejected = (oqeCollections, errorMessages, setSuperuserStop) => {
  const stationParentRecords = oqeCollections.filter(oqe => oqe.collectionName === "RT_STATIONS_COLLECTION");

  const allStationDispositions = []

  stationParentRecords && stationParentRecords.map(station => {

    //counter2 index is the current Station Number we are targeting
    const stationNameID = `STATION_DISP_${station.id.counter2}`;

    const currentStationRecord = oqeCollections.filter(oqe => oqe.name === stationNameID);
    const currentStationValue = currentStationRecord && currentStationRecord[0].value;

    allStationDispositions.push(currentStationValue)
  })

  if (!allStationDispositions.includes("R")) {
    errorMessages.current.push(`At least one Station must be Rejected.`)
    setSuperuserStop(true);
  }
}

export const validateFinalDisposition = (signatureType, processType, routingType, oqeCollections, errorMessages, setSuperuserStop) => {
  let allowProgression = true;

  const STANDARD_KICK = "Kick";
  const STANDARD_SIGN = "SAT";

  if (oqeCollections && processType === P1 && routingType === P1_RT_VIEWER) { //Only run this check on P1 RT VIEWER

    const finalDispositionRecord = oqeCollections.filter(oqe => oqe.name === "FINAL_DISPOSITION");
    const finalDispValue = finalDispositionRecord && finalDispositionRecord[0].value && finalDispositionRecord[0].value.trim()
    console.log(`FINAL DISPOSITION ${finalDispValue}`)

    // Final Disposition OQE value is "A" or not A will generate error messages for below criterias.  All Error messages will be hard stop preventing super user from signing as well.
    //  Rule 1:   Final Disposition not equal to A then Defect Code 1 Must be filled out.
    //  Rule 2:   Final Disposition = A then all underlying station disposition values needs to be also "A".  If false then show error message "Not All Stations are Approved"
    if (finalDispValue !== "") {  //Because this OQE is optional depending on RT Shot quality OQE we ignore if blank string.
      if (finalDispValue === "A" && signatureType !== STANDARD_KICK) {

        const stationParentRecords = oqeCollections.filter(oqe => oqe.collectionName === "RT_STATIONS_COLLECTION");

        const allStationDispositions = []

        stationParentRecords && stationParentRecords.map(station => {

          //counter2 index is the current Station Number we are targeting
          const stationNameID = `STATION_DISP_${station.id.counter2}`;

          const currentStationRecord = oqeCollections.filter(oqe => oqe.name === stationNameID);
          const currentStationValue = currentStationRecord && currentStationRecord[0].value;

          allStationDispositions.push(currentStationValue)
        })

        let showErrorMessage = false;

        allStationDispositions.map(stationDisp => {
          if (stationDisp !== "A") {
            showErrorMessage = true;
          }
        })

        if (showErrorMessage) {
          // errorMessages.current.push(`Not All Stations are Approved.  You Entered ${allStationDispositions}`)
          errorMessages.current.push(`Not All Stations are Approved.`)
          setSuperuserStop(true);
        }

      }
      else if (finalDispValue !== "A" && signatureType === STANDARD_SIGN) {
        errorMessages.current.push(`A Kick sign must be done if Final Disposition is not A.`)
        allowProgression = false;
        setSuperuserStop(true);
      }
      else if (finalDispValue === "A" && signatureType === STANDARD_KICK) {
        errorMessages.current.push(`A Kick sign cannot have Final Disposition A.`)
        allowProgression = false;
        setSuperuserStop(true);
      }
      else if (finalDispValue !== "A" && signatureType == STANDARD_KICK) {

        const defectCode1Record = oqeCollections.filter(oqe => oqe.name === "DEFECT_CODE_1");
        const defectCode1Value = defectCode1Record && defectCode1Record[0].value && defectCode1Record[0].value.trim()
        if (defectCode1Value === "") {
          errorMessages.current.push(`Final Disposition ${finalDispValue} requires a Defect Code 1 entry.`)
          allowProgression = false;
          setSuperuserStop(true);
        }

        //CGOLDM-2273 Error check for Standard Kick must have at least one Station Rejected
        atLeastOneStationRejected(oqeCollections, errorMessages, setSuperuserStop);
      }
    }
  }

  return allowProgression;
};
