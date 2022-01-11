import React, { useEffect } from "react";
import AdminUpdateReworkTable from "./AdminUpdateReworkTable";
import { Grid } from "@material-ui/core/";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import {convertUTCDateToLocalDate} from "../helpers/cpjUtils";

const propTypes = {};
const defaultProps = {};

const signaturesTableHeader = [
  {
    title: "Routing",
    field: "routingTypeDisplay"
  },
  {
    title: "Sequence",
    field: "xrefSeq"
  },
  {
    title: "Sign Type",
    field: "signType"
  },
  {
    title: "Previous Seq Status",
    field: "previousSigStatus"
  },
  { title: "Date Signed", field: "dateTime" },
  {
    title: "Comments",
    field: "comments"
  },
  {
    title: "ES Name",
    field: "username"
  },
  {
    title: "Badge",
    field: "badge"
  }
];

const getWeldLayer = signature => {
  let weldLayerName = "";

  const weldLayerCount = signature.oqes
    ? signature.oqes.filter(oqe => oqe.id.name === "WELD_LAYER")
    : null;

  weldLayerCount[0]
    ? (weldLayerName = ` - Layer ${weldLayerCount[0].value}`)
    : null;

  return weldLayerName;
};

const getPlyLayer = signature => {
  let layerName = "";

  const layerCount = signature.signature.subRoute

  layerName = ` - Layer ${layerCount}`
    
  return layerName;
};

const getOQEDetails = signature => {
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

    signature.oqesCollection
      ? signature.oqesCollection.map((oqe, index) => {
      debugger
      oqesList.push(
        <Grid key={index} item xs={3}>
          <RoutingsOQERow
            key={index}
            label={oqe.displayName}
            labelData={oqe.value}
          />
        </Grid>
      )
      }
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

const prepareRows = (signaturesMap, previousSeqSummary, previousSeq) => {
  let signatureRows = [];

  //console.log("MAP: " + signaturesMap);

  signaturesMap.map((signature, index) => {

    const oqesList = signature ? getOQEDetails(signature) : null;

    let routingName = signature.signature.routingType; //Default, next check if it's in WELD INT OR FINAL routing and if so append with Layer count".

    if (routingName === "WELD INT OR FINAL") {
      routingName = routingName + getWeldLayer(signature);
    }
    else if(routingName === "PLY LAYER" || routingName === "PLY CHECK"){
      routingName = routingName + getPlyLayer(signature);
    }

    let previousSignatureStatus = "N/A"

    let i
  
    // make sure it is a current sequence signature
    if(signature.signature.xrefSeq != previousSeq) {

      for(i in previousSeqSummary){
        if(previousSeqSummary[i].routingType === signature.signature.routingType){
          previousSignatureStatus = previousSeqSummary[i].status
        }
      }
    }

    //For Admin Update Rework we only want to show the Signed Records ("S") and Prev Records ("P") that are not kicked and also show all Pending Kick Records.
    if (
      ((signature.signature.signType === "S" ||
        signature.signature.signType === "P"
        || signature.signature.signType === "K") &&
        signature.signature.kicked !== "K")
    ) {
      //Format the date coming from the server from GMT to easier to read local time.
      const formattedDate = convertUTCDateToLocalDate(
        new Date(signature.signature.dateTime)
      );

      //Final check to prevent a corrupted state seen in Weld Int or Final where too many kick signatures can be prevd
      // if(!weldIntOrFinalCorrupted(signature, signaturesMap, routingName)){

      signatureRows.push({
        key: index,
        username: signature.signature.username,
        routingTypeDisplay: routingName,
        routingTypeRaw: signature.signature.routingType,
        dateTime: formattedDate,
        comments: signature.signature.comments,
        badge: signature.signature.badge,
        signType: signature.signature.signType,
        details: oqesList,
        oqes: signature.oqes,
        oqesCollection: signature.oqesCollection,
        fillers: signature.fillers,
        signatureID: signature.signature.id,
        correctiveSignerId: signature.signature.correctiveSignerId,
        correctiveSignerBadge: signature.signature.correctiveSignerBadge,
        xrefId: signature.signature.xrefId,
        xrefSeq: signature.signature.xrefSeq,
        previousSigStatus: previousSignatureStatus,
        subRoute: signature.signature.subRoute,
        rawDate: signature.signature.dateTime,
        changeNumber: signature.signature.changeNumber
      });
    }
    // }
  });

  return signatureRows;
};

const weldIntOrFinalCorrupted = (signature, signaturesMap) =>{
  let corruptedState = false;

  const s = signature.signature;

  //Only check on WELD INT OR FINAL and on Rework Kicks
  if (s.routingType === "WELD INT OR FINAL"  && s.signType === "K") {
    // console.log((signature))
    
    const welderCountOQE = signature.oqes.filter(oqe => (oqe.id.name === "WELDER_COUNT"))
    const welderCountValue = welderCountOQE[0].value;

    // 
    
    const signatuerLayerNumber = s.subRoute;  //Layer Number
    const signatureChangeNumber = s.changeNumber;  //Change Number
    const allWeldIntOrFinalLayerSignatures = signaturesMap.filter(sig => (sig.signature.subRoute === signatuerLayerNumber && sig.signature.changeNumber === signatureChangeNumber));

    //The welder count value and number of signatures available for Kicking for this layer should match else we have a corrupted layer scenario.
    //Do not allow the user to Prev this signature
    if(parseInt(welderCountValue) !== allWeldIntOrFinalLayerSignatures.length){
      console.log(`Corrupted Kick/Prev State for Weld Int or Final AUR Preving on layer ${signatuerLayerNumber}.`)
      console.log(`${allWeldIntOrFinalLayerSignatures.length} Kick Signatures availabe to Prev but Welder Count valid signatures is ${welderCountValue}`)
      corruptedState = true;
    }

  }

  return corruptedState;
}

const PrepAndShowAdminUpdateReworkTable = ({
  signatures,
  updateRecordToKick,
  updateRecordToPrev,
  updateRecordToOpen,
  clearUnnecessaryRecords,
  kickedRecords,
  recordToOpen,
  setFullListOfRecords,
  previousSeq,
  previousSeqSummary,
  highestWeldID,
  setHighestWeldID
}) => {
  const rows = prepareRows(signatures, previousSeqSummary, previousSeq);

  // Use effect with its second parameter being [] acts the same as componentDidMount in class components
  useEffect(() => {
    setFullListOfRecords(rows);
    findHighestWeldID(rows);
  }, []);
 
  const findHighestWeldID = (rows) =>{
    let highestID = 0

    let i
    
    for(i in rows){
      if(rows[i].routingTypeRaw === "WELD INT OR FINAL"){
        if(rows[i].signatureID > highestID){
          highestID = rows[i].signatureID
        }
      }
    }

    setHighestWeldID(highestID)
  }

  return (
    <>
      <AdminUpdateReworkTable
        tableTitle="Signatures"
        header={signaturesTableHeader}
        rows={rows}
        detailsTT="Show Details Objective Quality Evidence"
        sortable={false}
        searchable={false}
        showToolBar={false}
        updateRecordToKick={updateRecordToKick}
        updateRecordToPrev={updateRecordToPrev}
        updateRecordToOpen={updateRecordToOpen}
        clearUnnecessaryRecords={clearUnnecessaryRecords}
        kickedRecords={kickedRecords}
        recordToOpen={recordToOpen}
        previousSeq={previousSeq}
        highestWeldID={highestWeldID}
      />
    </>
  );
};

PrepAndShowAdminUpdateReworkTable.propTypes = propTypes;
PrepAndShowAdminUpdateReworkTable.defaultProps = defaultProps;

export default PrepAndShowAdminUpdateReworkTable;
