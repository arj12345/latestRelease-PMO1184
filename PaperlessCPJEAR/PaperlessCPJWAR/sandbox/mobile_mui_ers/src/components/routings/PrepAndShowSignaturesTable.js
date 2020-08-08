import React from "react";
import ERSTables from "../customShared/ERSTables";
import { Grid } from "@material-ui/core/";
import RoutingsOQERow from "../routings/RoutingsOQERow";

const propTypes = {};
const defaultProps = {};

const signaturesTableHeader = [
  {
    title: "Routing",
    field: "routingType"
  },
  {
    title: "Sign Type",
    field: "signType"
  },
  { title: "Date Signed", field: "dateTime" },
  {
    title: "User",
    field: "username"
  },
  {
    title: "Badge",
    field: "badge"
  }
];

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

  signature.fillers
    ? signature.fillers.map((oqe, index) => {
        const fillerCounter = index + 1;

        oqesList.push(
          <Grid key={index} item xs={3}>
            <RoutingsOQERow
              key={index}
              label={`Filler ${fillerCounter} MIC`}
              labelData={oqe.fillerMic}
            />
            <RoutingsOQERow
              key={index}
              label={`Filler ${fillerCounter} Material Type`}
              labelData={oqe.fillerMatType}
            />
            <RoutingsOQERow
              key={index}
              label={`Filler ${fillerCounter} Material Size`}
              labelData={oqe.fillerMatSize}
            />
          </Grid>
        );
      })
    : null;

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

const getFillerOQEDetails = fillers => {
  return (
    <>
      <Grid item xs={12}>
        <Grid container item xs={12} spacing={1}>
          {fillers.map((oqe, index) => (
            <Grid key={index} item xs={3}>
              <RoutingsOQERow
                key={index}
                label={"Filler MIC"}
                labelData={oqe.fillerMic}
              />
              <RoutingsOQERow
                key={index}
                label={"Filler Material Type"}
                labelData={oqe.fillerMatType}
              />
              <RoutingsOQERow
                key={index}
                label={"Filler Material Size"}
                labelData={oqe.fillerMatSize}
              />
            </Grid>
          ))}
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
    // const fillersList = signature.fillers ? getFillerOQEDetails(signature.fillers) : null;

    // const oqesPlusFillersList = {oqesList, fillersList}

    //Format the date coming from the server from GMT to easier to read local time.
    const formattedDate = convertUTCDateToLocalDate(
      new Date(signature.signature.dateTime)
    );

    signatureRows.push({
      key: index,
      username: signature.signature.username,
      routingType: signature.signature.routingType,
      dateTime: formattedDate,
      badge: signature.signature.badge,
      signType: signature.signature.signType,
      details: oqesList
    });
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

const PrepAndShowSignaturesTable = ({ signatures }) => {
  const rows = prepareRows(signatures);

  return (
    <>
      <ERSTables
        tableTitle="Signatures"
        header={signaturesTableHeader}
        rows={rows}
        detailsTT="Show Details Objective Quality Evidence"
      />
    </>
  );
};

PrepAndShowSignaturesTable.propTypes = propTypes;
PrepAndShowSignaturesTable.defaultProps = defaultProps;

export default PrepAndShowSignaturesTable;
