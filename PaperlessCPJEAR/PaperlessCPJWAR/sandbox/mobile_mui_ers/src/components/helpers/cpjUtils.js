import Grid from "@material-ui/core/Grid";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";

//Function to help convert DB timestamp to a more user friendly UI date and time
export const convertUTCDateToLocalDate = date => {
  const localDate = new Date(
    date.getTime() + date.getTimezoneOffset() * 60 * 1000
  );

  const offset = date.getTimezoneOffset() / 60;
  const hours = date.getHours();

  localDate.setHours(hours + offset);

  return localDate.toLocaleString();
};

export const getDistinctList = (entireList) => {

  if (!entireList) {
    return ""
  }
  else {
    return [...new Set(entireList)]
  }
}

export const getWeldLayer = signature => {
  let weldLayerName = "";

  const weldLayerCount = signature.oqes
    ? signature.oqes.filter(oqe => oqe.id.name === "WELD_LAYER")
    : null;

  if (weldLayerCount !== null) {

    weldLayerCount[0]
      ? (weldLayerName = ` - Layer ${weldLayerCount[0].value}`)
      : null;
  }

  return weldLayerName;
};


//Function to show nicely formatted Signature OQEs in a grid layout.  Proper formatting of a signature record is required.
export const showOQEDetails = signature => {
  const oqesList = [];

  signature.oqes
    ? signature.oqes.map((oqe, index) =>
      oqesList.push(
        <Grid key={index} item xs={3}>
          <RoutingsOQERow
            key={index}
            label={oqe.id.name}
            labelData={oqe.value}
          />
        </Grid>
      )
    )
    : null;

  let keyIndexCounter = 1000;

  signature.fillers
    ? signature.fillers.map((oqe, index) => {
      const fillerCounter = index + 1;
      keyIndexCounter = keyIndexCounter + 10; //Used to generate a unique key for react mapping and avoid react unique key warning message.
      oqesList.push(
        <Grid key={keyIndexCounter} item xs={3}>
          <RoutingsOQERow
            key={keyIndexCounter + 1}
            label={`Filler ${fillerCounter} MIC`}
            labelData={oqe.fillerMic}
          />
          <RoutingsOQERow
            key={keyIndexCounter + 2}
            label={`Filler ${fillerCounter} Material Type`}
            labelData={oqe.fillerMatType}
          />
          <RoutingsOQERow
            key={keyIndexCounter + 3}
            label={`Filler ${fillerCounter} Material Size`}
            labelData={oqe.fillerMatSize}
          />
        </Grid>
      );
    })
    : null;

  // console.log(
  //   `Routing Type=${signature.signature.routingType} OQE List Size=${oqesList.length}`
  // );

  if (oqesList.length === 0) {
    return null;
  }

  return (
    <>
      <Grid item xs={12}>
        <Grid container item xs={12} spacing={1}>
          {oqesList}
        </Grid>
      </Grid>
    </>
  );
};
