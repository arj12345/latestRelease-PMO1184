import React from "react";
import ERSTablesDense from "../customShared/ERSTablesDense";
import { Grid, Typography } from "@material-ui/core/";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import Check from "@material-ui/icons/Check";
import Spellcheck from "@material-ui/icons/Spellcheck";
import Adjust from "@material-ui/icons/Adjust";
import SignRecordDetails from "./SignRecordDetails";
import { convertUTCDateToLocalDate } from "../helpers/cpjUtils";
import {showOQEDetails} from "../helpers/UI/signatureUI";

const propTypes = {};
const defaultProps = {};

const signaturesTableHeader = [
  {
    title: "",
    field: "displayOrder",
  },
  {
    title: "Routing",
    field: "routingType"
  },
  {
    title: "Sign Type",
    field: "signType",
    cellStyle: {
      textAlign: "center"
    }
  },
  {
    title: "Status",
    field: "signStatus"
  },
  {
    title: "Comments",
    field: "comments",
    width: 400,
    maxWidth: 500,
    cellStyle: {
      wordBreak: "break-all"
    }
  },
  {
    title: "ES Name",
    field: "username",
  },
  { title: "Date Signed", field: "dateTime" },
  {
    title: "Details",
    field: "signDetails"
  }
];

const isWasherLayer = oqes => {
  let washerLayer = "";

  const waherLayerOQE = oqes ? oqes.filter(oqe => oqe.id.name === "WASHER_LAYER") : null;

  waherLayerOQE[0] ? (washerLayer = waherLayerOQE[0].value) : null;

  return washerLayer;
};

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

// const getOQEDetails = signature => {
//   const oqesList = [];

//   signature.oqes
//     ? signature.oqes.map((oqe, index) =>
//       oqesList.push(
//         <Grid key={index} item xs={3}>
//           <RoutingsOQERow
//             key={index}
//             label={oqe.id.name}
//             labelData={oqe.value}
//           />
//         </Grid>
//       )
//     )
//     : null;

//   // Collections list should be sorted already.  Get the final count from the last record. 
//   // Logic will need updating if support for more than one collection per routing is needed. 
//   // Updates to this section also needed if we end up merging in original oqe table into this new group OQES table
//   const lastCollectionRecord = signature.oqesCollection && signature.oqesCollection[signature.oqesCollection.length - 1];

//   const numberOfCollections = lastCollectionRecord && lastCollectionRecord.id.counter1;
//   const nameOfCollection = lastCollectionRecord && lastCollectionRecord.collectionName;
//   const collectionTitle = nameOfCollection&&nameOfCollection.includes("_JOINT") ? "Joint" : "Layer";  //Currently only Joint and Layer collections, expand logic when needed.  Default to "Layer"

//   numberOfCollections&&console.log("Number Of Collections: " + numberOfCollections);

//   for (let i = 1; i <= numberOfCollections; i++) {
//     let collectionGroup = signature.oqesCollection && signature.oqesCollection.filter(oqe => oqe.id.counter1 === i);

//     const collectionsList = [];

//     collectionGroup
//       ? collectionGroup.map((oqe, index) => {

//         collectionsList.push(
//           <RoutingsOQERow
//             key={oqe.id.counter1}
//             label={oqe.displayName}
//             labelData={oqe.value}
//           />
//         )

//       }
//       )
//       : null;

//     oqesList.push(
//       <Grid key={keyIndexCounter} item xs={3}>
//         <b>{collectionTitle} {i}</b>
//         {collectionsList}
//       </Grid>
//     );

//   }



//   let keyIndexCounter = 1000;

//   signature.fillers
//     ? signature.fillers.map((oqe, index) => {
//       const fillerCounter = index + 1;
//       keyIndexCounter = keyIndexCounter + 10; //Used to generate a unique key for react mapping and avoid react unique key warning message.
//       oqesList.push(
//         <Grid key={keyIndexCounter} item xs={3}>
//           <RoutingsOQERow
//             key={keyIndexCounter + 1}
//             label={`Filler ${fillerCounter} MIC`}
//             labelData={oqe.fillerMic}
//           />
//           <RoutingsOQERow
//             key={keyIndexCounter + 2}
//             label={`Filler ${fillerCounter} Material Type`}
//             labelData={oqe.fillerMatType}
//           />
//           <RoutingsOQERow
//             key={keyIndexCounter + 3}
//             label={`Filler ${fillerCounter} Material Size`}
//             labelData={oqe.fillerMatSize}
//           />
//         </Grid>
//       );
//     })
//     : null;

//   // console.log(
//   //   `Routing Type=${signature.signature.routingType} OQE List Size=${oqesList.length}`
//   // );

//   if (oqesList.length === 0) {
//     return null;
//   }

//   return (
//     <>
//       <Grid item xs={12}>
//         <Grid container item xs={12} spacing={1}>
//           {oqesList}
//         </Grid>
//       </Grid>
//     </>
//   );
// };

const prepareRows = signaturesMap => {
  let signatureRows = [];

  // console.log("MAP: " + signaturesMap);

  signaturesMap.map((signature, index) => {
    const oqesList = signature ? showOQEDetails(signature) : null;

    let routingName = signature.signature.routingType; //Default, next check if it's in WELD INT OR FINAL routing and if so append with Layer count".

    if (routingName === "WELD INT OR FINAL") {
      routingName = routingName + getWeldLayer(signature);
    }
    else if (routingName === "PLY LAYER" || routingName === "PLY CHECK") {
      routingName = routingName + getPlyLayer(signature);
    }

    //Format the date coming from the server from GMT to easier to read local time.
    const formattedDate = signature.signature.dateTime
      ? convertUTCDateToLocalDate(new Date(signature.signature.dateTime))
      : null;

    //Format the date coming from the server from GMT to easier to read local time.
    const formattedModifiedDate = signature.signature.modifiedTime
      ? convertUTCDateToLocalDate(new Date(signature.signature.modifiedTime))
      : null;

    //Since there can be multiple Admin Update signature records in the table want to make sure to hide any previous ones that are no longer marked as Pending "P"
    if (
      signature.signature.signType === "S" ||
      "Z" ||
      signature.signature.pending === "P" ||
      (signature.signature.signType === "K" &&
        signature.signature.adminSignType === null)
    ) {
      signatureRows.push({
        key: index,
        displayOrder: index + 1,
        username: signature.signature.username,
        routingType: routingName,
        dateTime: formattedDate,
        badge: signature.signature.badge,
        signDetails: (
          <SignRecordDetails
            routingType={routingName}
            signType={signature.signature.signType}
            dateTime={formattedDate}
            formattedModifiedDate={formattedModifiedDate}
            user={signature.signature.username}
            badge={signature.signature.badge}
            comments={signature.signature.comments}
            changeNumber={signature.signature.changeNumber}
            kicked={signature.signature.kicked}
            adminSignType={signature.signature.adminSignType}
          />
        ),
        signStatus: getSignStatus(signature.signature, signature.oqes),
        comments: signature.signature.comments,
        signType: signature.signature.signType,
        pending: signature.signature.pending,
        kicked: signature.signature.kicked,
        modifiedTime: formattedModifiedDate,
        changeNumber: signature.signature.changeNumber,
        details: oqesList
      });
    }
  });

  return signatureRows;
};

const getSignStatus = (signatureRecord, oqes) => {
  let status = "";

  const type = signatureRecord.signType; // S, Z, K, or P
  const pendingFlag = signatureRecord.pending; // P flag for pending else null
  const kickFlag = signatureRecord.kicked; // K for kicked Sign or Prev Record
  const auSignType = signatureRecord.adminSignType ? `(AU ${signatureRecord.adminSignType})` : ""; // Admin Update type.  e.g.  "Editorial"

  // status = `${type} - ${pendingFlag} - ${kickFlag} - ${auSignType}`;
  status = ``;

  if (type === "S" && pendingFlag === null && kickFlag === null && signatureRecord.routingType === "PLY CHECK") {
    status = <Spellcheck style={{ color: "red" }} />;
  }
  else if (type === "S" && pendingFlag === null && kickFlag === null && signatureRecord.routingType === "PLY LAYER") {

    (isWasherLayer(oqes) === "YES") ? (status = <div><Check style={{ color: "green" }} /><Adjust style={{ color: "black" }} /></div>) : (status = <Check style={{ color: "green" }} />);

  }
  else if (type === "S" && pendingFlag === null && kickFlag === null) {
    status = <Check style={{ color: "green" }} />;
  }
  else if (type === "K" && pendingFlag === "P") {
    // status = `Corrective Sign`
    status = `Pending ${auSignType}`;
  } else if (type === "K" && pendingFlag === null) {  //Regulare Kick that is not pending from AU
    status = ``;
  } else if (type === "S" && kickFlag === "K") {
    status = `Kicked ${auSignType}`;
  } else if (type === "K" && kickFlag === "P") {
    status = `Prev'd ${auSignType}`;
  } else if (type === "P" && kickFlag === "K") {
    status = `Kicked ${auSignType}`;
  } else if (type === "P" && kickFlag === null) {
    status = <Check style={{ color: "green" }} />;
  }

  return status;
};

const PrepAndShowSignaturesTable = ({ signatures, setTableCount }) => {
  const rows = prepareRows(signatures);

  setTableCount(rows.length);

  return (
    <>
      <ERSTablesDense
        tableTitle="Signatures"
        header={signaturesTableHeader}
        rows={rows}
        detailsTT="Show Details Objective Quality Evidence"
        sortable={true}
        searchable={true}
        showToolBar={true}
      />
    </>
  );
};

PrepAndShowSignaturesTable.propTypes = propTypes;
PrepAndShowSignaturesTable.defaultProps = defaultProps;

export default PrepAndShowSignaturesTable;
