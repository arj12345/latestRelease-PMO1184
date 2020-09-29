import React from "react";
import ERSTables from "../customShared/ERSTables";
import { Grid } from "@material-ui/core/";
import RoutingsOQERow from "../routings/RoutingsOQERow";

const propTypes = {};
const defaultProps = {};

const signaturesTableHeader = [
  {
    title: "",
    field: "displayOrder"
  },
  {
    title: "Routing",
    field: "routingType"
  },
  {
    title: "Sign Type",
    field: "signType"
  },
  {
    title: "Pending",
    field: "pending"
  },
  {
    title: "Kicked",
    field: "kicked"
  },
  { title: "Date Signed", field: "dateTime" },
  { title: "Modified", field: "modifiedTime" },
  {
    title: "User",
    field: "username"
  },
  {
    title: "Badge",
    field: "badge"
  },
  {
    title: "Change Number",
    field: "changeNumber"
  }
];

const getWeldLayer = signature => {
  let weldLayerName = "";

  const weldLayerCount = signature.oqes ? signature.oqes.filter(oqe => oqe.id.name === "WELD_LAYER"): null;

  weldLayerCount[0] ? weldLayerName = ` - Layer ${weldLayerCount[0].value}` : null;

  return weldLayerName;
}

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
        keyIndexCounter = keyIndexCounter + 10;  //Used to generate a unique key for react mapping and avoid react unique key warning message.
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

const prepareRows = signaturesMap => {
  let signatureRows = [];

  // console.log("MAP: " + signaturesMap);

  signaturesMap.map((signature, index) => {
    const oqesList = signature ? getOQEDetails(signature) : null;

    let routingName = signature.signature.routingType;  //Default, next check if it's in WELD INT OR FINAL routing and if so append with Layer count".

    if(routingName === 'WELD INT OR FINAL'){
      routingName = routingName + getWeldLayer(signature);
    }

    //Format the date coming from the server from GMT to easier to read local time.
    const formattedDate = signature.signature.dateTime ?(convertUTCDateToLocalDate(
      new Date(signature.signature.dateTime)
    )): null;

    //Format the date coming from the server from GMT to easier to read local time.
    const formattedModifiedDate = signature.signature.modifiedTime ? (convertUTCDateToLocalDate(
      new Date(signature.signature.modifiedTime)
    )) : null;

    //Since there can be multiple Admin Update signature records in the table want to make sure to hide any previous ones that are no longer marked as Pending "P"
    if (signature.signature.signType === "S"||"Z" || signature.signature.pending === "P"  || (signature.signature.signType === "K" && signature.signature.adminSignType === null) ) {

    signatureRows.push({
      key: index,
      displayOrder: index + 1,
      username: signature.signature.username,
      routingType: routingName,
      dateTime: formattedDate,
      badge: signature.signature.badge,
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

const convertUTCDateToLocalDate = date => {

  const localDate = new Date(
    date.getTime() + date.getTimezoneOffset() * 60 * 1000
  );

  const offset = date.getTimezoneOffset() / 60;
  const hours = date.getHours();

  localDate.setHours(hours + offset);

  return localDate.toLocaleString();
};

const PrepAndShowSignaturesTable = ({ signatures, setTableCount }) => {
  const rows = prepareRows(signatures);

  setTableCount(rows.length);

  return (
    <>
      <ERSTables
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
