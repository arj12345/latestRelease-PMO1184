import React from "react";
import ERSTables from "../customShared/ERSTables";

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

const prepareRows = signaturesMap => {
  let signatureRows = [];

  signaturesMap.map((signature, index) => {

    //Format the date coming from the server from GMT to easier to read local time.
    const formattedDate = convertUTCDateToLocalDate(
      new Date(signature.dateTime)
    );

    signatureRows.push({
      key: index,
      username: signature.username,
      routingType: signature.routingType,
      dateTime: formattedDate,
      badge: signature.badge,
      signType: signature.signType
    });
  });

  return signatureRows;
};

const convertUTCDateToLocalDate = date => {
  const localDate = new Date(date.getTime() + date.getTimezoneOffset() * 60 * 1000);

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
