import { Grid } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../../routings/RoutingsOQERow";

const getFillerCollectionCounts = (allPreviousFillers) => {

  const uniqueCollectionCount = [];

  allPreviousFillers && allPreviousFillers.map((prevFiller) => {
    uniqueCollectionCount.push(prevFiller.id.counter1)
  })
  return [...new Set(uniqueCollectionCount)]
}

export const showOQEDetails = (signature) => {
  const oqesList = [];
  //Original non-collection OQE records. Switchover to SIGNATURE_OQES table 5/01/22 CGOLDM-1970
  signature.oqesCollection&&signature.oqesCollection.map((oqe, index) =>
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
            label={oqe.name}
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


  //Attachments List
  const attachmentGroupParent = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.collectionName === "ATTACHMENT COLLECTION");

  attachmentGroupParent && attachmentGroupParent.map((attachment, index) => {
    // console.log(collection)
    const attachmentsList = [];
    const collectionChildIDs = attachment.id.counter1 && attachment.id.counter1  //Counter1 value represents the group of children OQE ids for each collection
    const collectionGroupChildren = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.id.counter1 === collectionChildIDs);
   
    collectionGroupChildren && collectionGroupChildren.map((oqe, index) => {

      if (oqe.id.counter2 !== 0) {  //Counter2 zero record represents the parent collection record.  filter out since we already show this.
        attachmentsList.push(
          <RoutingsOQERow
            key={oqe.id.counter1}
            label={oqe.name}
            longLabel={oqe.displayName}
            labelData={oqe.value}
          />
        )
      }

    }
    )

    //Display the title of the collection along with all child oqe members below parent
    oqesList.push(
      <Grid key={attachment.displayName} item xs={3}>
        <b>{attachment.displayName}</b>
        {attachmentsList}
      </Grid>
    );
  })







  //For this one signature find all filler collection records
  const fillersCollection = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.collectionName === "FILLERS_COLLECTION");

  const collectionsCounter = getFillerCollectionCounts(fillersCollection);

  collectionsCounter&&collectionsCounter.map((collection, index) => {
      // const fillerCollectionCount = index + 1;

      //Now filter out by matching oqe collection counter
      const singleFillerCollection = fillersCollection.filter(oqe => oqe.id.counter1 === collection);

      const fillerList = [];

      singleFillerCollection
        && singleFillerCollection.map((filler, index) => {

          const uniqueKey = `${filler.id.counter1}${filler.id.counter2}`

          fillerList.push(
            <RoutingsOQERow
              key={uniqueKey}
              label={filler.displayName}
              labelData={filler.value}
            />
          );
        })


      oqesList.push(
        <Grid key={collection + 100} item xs={3}>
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