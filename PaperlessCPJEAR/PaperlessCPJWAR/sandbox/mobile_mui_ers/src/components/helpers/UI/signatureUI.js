import { Grid } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../../routings/RoutingsOQERow";

export const showOQEDetails = (signature) => {
  const oqesList = [];

  //Original non-collection OQE records. Records from SIGNATURE_OQE table
  signature.oqesCollection
    ? signature.oqesCollection.map((oqe, index) =>
      //Only way to separate a regular sign oqe record vs a Collection type is search for "COLLECTION" string in collection Name field
      // Or depend on counter2 being set to -1.  We show collections below so don't need to display twice.  
      (oqe.id.counter2 < 0) && oqesList.push(
        <Grid key={index} item xs={3}>
          <RoutingsOQERow
            key={index}
            label={oqe.name}
            longLabel={oqe.displayName}
            labelData={oqe.value}
          />
        </Grid>
      )
    )
    : null;


  //New Collection records added for POLY/LEAD support. Records from SIGNATURE_OQES table
  const collectionGroupParent = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.id.counter2 === 0);

  collectionGroupParent && collectionGroupParent.map((collection, index) => {
    // console.log(collection)
    const collectionsList = [];
    const collectionChildIDs = collection.id.counter1 && collection.id.counter1  //Counter1 value represents the group of children OQE ids for each collection
    const collectionGroupChildren = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.id.counter1 === collectionChildIDs);

    collectionGroupChildren && collectionGroupChildren.map((oqe, index) => {

      if (oqe.id.counter2 !== 0) {  //Counter2 zero record represents the parent collection record.  filter out since we already show this.
        collectionsList.push(
          <RoutingsOQERow
            key={oqe.id.counter1}
            label={oqe.displayName}
            longLabel={oqe.displayName}
            labelData={oqe.value}
          />
        )
      }

    }
    )

    //Display the title of the collection along with all child oqe members below parent
    oqesList.push(
      <Grid key={collection.displayName} item xs={3}>
        <b>{collection.displayName}</b>
        {collectionsList}
      </Grid>
    );
  })


  const fillersCollection = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.collectionName === "FILLERS_COLLECTION");

  //Filler records.  Records from FILLER_OQE table
  let keyIndexCounter = 1000;

  fillersCollection&&fillersCollection.map((oqe, index) => {
      const fillerCounter = index + 1;
      keyIndexCounter = keyIndexCounter + 10; //Used to generate a unique key for react mapping and avoid react unique key warning message.

      //Now filter out by matching oqe collection counter
      const singleFillerCollection = fillersCollection.filter(oqe => oqe.id.counter1 === fillerCounter);

      const fillerList = [];

      singleFillerCollection
        && singleFillerCollection.map((filler, index) => {
          const fillerCounter = index + 1;

          // const fillerOQELabel = `${filler.displayName} ${fillerCounter}`

          fillerList.push(
            <RoutingsOQERow
              key={filler.counter1 + filler.counter2}
              label={filler.displayName}
              labelData={filler.value}
            />
          );
        })


      oqesList.push(
        <Grid key={keyIndexCounter} item xs={3}>
          {fillerList}
        </Grid>
      );
    });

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