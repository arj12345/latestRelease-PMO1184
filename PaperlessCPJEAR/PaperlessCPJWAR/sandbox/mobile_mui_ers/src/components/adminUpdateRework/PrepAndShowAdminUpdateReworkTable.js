import React, { useEffect } from "react";
import AdminUpdateReworkTable from "./AdminUpdateReworkTable";
import { Grid } from "@material-ui/core/";
import RoutingsOQERow from "../routings/RoutingsOQERow";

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

  // console.log("MAP: " + signaturesMap));

  signaturesMap.map((signature, index) => {
    const oqesList = signature ? getOQEDetails(signature) : null;

    let routingName = signature.signature.routingType; //Default, next check if it's in WELD INT OR FINAL routing and if so append with Layer count".

    if (routingName === "WELD INT OR FINAL") {
      routingName = routingName + getWeldLayer(signature);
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
        fillers: signature.fillers,
        signatureID: signature.signature.id,
        correctiveSignerId: signature.signature.correctiveSignerId,
        correctiveSignerBadge: signature.signature.correctiveSignerBadge,
        xrefId: signature.signature.xrefId,
        xrefSeq: signature.signature.xrefSeq,
        previousSigStatus: previousSignatureStatus,
        subRoute: signature.signature.subRoute
      });
    }
  });

  return signatureRows;
};

const convertUTCDateToLocalDate = date => {
  const localDate = new Date(
    date.getTime() + date.getTimezoneOffset() * 60 * 1000
  );

  const offset = date.getTimezoneOffset() / 60;
  const hours = date.getHours();

  localDate.setHours(hours + offset);

  return localDate.toLocaleString();
};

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
