import { Grid } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../../routings/RoutingsOQERow";
import AttachmentsOQERow from "../../attachments/AttachmentsOQERow";
import { NORMAL_OQE, HIDDEN_OQE, CHILD_OQE } from "../../../Constants"

const showNormalOQEs = (signature, oqesList) => {
  signature.oqesCollection && signature.oqesCollection.map((oqe, index) =>
    //Separate a regular sign oqe record vs a Collection type is search on "NORMAL" in oqeType field
    (oqe.oqeType === NORMAL_OQE) && oqesList.push(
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
}

const showNormalCollections = (signature, oqesList) => {

  //New Collection records added for POLY/LEAD support. Records from SIGNATURE_OQES table
  //Don't recognize ATTACHMENT_COLLECTION records, this needs to be handled differently.
  const collectionGroupParent = signature.oqesCollection && signature.oqesCollection.filter(oqe => (oqe.oqeType && oqe.oqeType.includes("_COLLECTION") && oqe.oqeType !== "ATTACHMENT_COLLECTION" && (oqe.oqeType !== NORMAL_OQE) && (oqe.oqeType !== HIDDEN_OQE)));

  collectionGroupParent && collectionGroupParent.map((collection, index) => {
    // console.log(collection)
    const collectionsList = [];
    const collectionChildIDs = collection.id.counter2 && collection.id.counter2
    const collectionGroupChildren = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.id.counter1 === collectionChildIDs);

    collectionGroupChildren && collectionGroupChildren.map((oqe, index) => {

      if (oqe.oqeType === CHILD_OQE) {  //Counter2 zero record represents the parent collection record.  filter out since we already show this.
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
}

const showFillerCollections = (signature, oqesList) => {
  //For this one signature find all filler collection records
  const fillersCollection = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.collectionName === "FILLERS_COLLECTION");

  const collectionsCounter = getFillerCollectionCounts(fillersCollection);

  collectionsCounter && collectionsCounter.map((collection, index) => {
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
}

const getFillerCollectionCounts = (allPreviousFillers) => {

  const uniqueCollectionCount = [];

  allPreviousFillers && allPreviousFillers.map((prevFiller) => {
    uniqueCollectionCount.push(prevFiller.id.counter1)
  })
  return [...new Set(uniqueCollectionCount)]
}

const showAttachmentCollections = (signature, oqesList) => {
  const allSignatureAttachments = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.collectionName === "ATTACHMENT_COLLECTION");

  const attachmentsList = [];

  const numberOfAttachmentOQEs = allSignatureAttachments.length > 0 && allSignatureAttachments.length

  allSignatureAttachments && allSignatureAttachments.map((attachment, index) => {

    attachmentsList.push(
      <AttachmentsOQERow
        key={index}
        label={attachment.displayName}
        longLabel={attachment.displayName}
        count={index + 1}
      />
    )
  })

  numberOfAttachmentOQEs && oqesList.push(
    <Grid key={attachmentsList} item xs={3}>
      <b>Attachments ({numberOfAttachmentOQEs})</b>
      {attachmentsList}
    </Grid>
  );
}

export const showOQEDetails = (signature) => {

  const oqesList = [];
  
  //Original non-collection OQE records. Switchover to SIGNATURE_OQES table 5/01/22 CGOLDM-1970
  showNormalOQEs(signature, oqesList);

  showNormalCollections(signature, oqesList);
  
  showFillerCollections(signature, oqesList);

  showAttachmentCollections(signature, oqesList);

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