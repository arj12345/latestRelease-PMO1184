import { Grid } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../../routings/RoutingsOQERow";

export const showOQEDetails = (signature) => {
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

  // Collections list should be sorted already.  Get the final count from the last record. 
  // Logic will need updating if support for more than one collection per routing is needed. 
  // Updates to this section also needed if we end up merging in original oqe table into this new group OQES table
  const lastCollectionRecord = signature.oqesCollection && signature.oqesCollection[signature.oqesCollection.length - 1];

  const numberOfCollections = lastCollectionRecord && lastCollectionRecord.id.counter1;
  const nameOfCollection = lastCollectionRecord && lastCollectionRecord.collectionName;
  const collectionTitle = nameOfCollection&&nameOfCollection.includes("_JOINT") ? "Joint" : "Layer";  //Currently only Joint and Layer collections, expand logic when needed.  Default to "Layer"

  numberOfCollections&&console.log("Number Of Collections: " + numberOfCollections);

  for (let i = 1; i <= numberOfCollections; i++) {
    let collectionGroup = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.id.counter1 === i);

    const collectionsList = [];

    collectionGroup
      ? collectionGroup.map((oqe, index) => {

        collectionsList.push(
          <RoutingsOQERow
            key={oqe.id.counter1}
            label={oqe.displayName}
            labelData={oqe.value}
          />
        )

      }
      )
      : null;

    oqesList.push(
      <Grid key={keyIndexCounter} item xs={3}>
        <b>{collectionTitle} {i}</b>
        {collectionsList}
      </Grid>
    );

  }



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