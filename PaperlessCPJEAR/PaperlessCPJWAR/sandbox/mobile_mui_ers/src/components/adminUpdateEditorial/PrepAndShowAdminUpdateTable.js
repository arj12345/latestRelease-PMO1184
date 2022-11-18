import React from "react";
import AdminUpdateTable from "./AdminUpdateTable";
import { Grid } from "@material-ui/core/";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import { convertUTCDateToLocalDate, getSpecialRoutingName } from "../helpers/cpjUtils";
import { showOQEDetails } from "../helpers/UI/signatureUI";

const propTypes = {};
const defaultProps = {};

const signaturesTableHeader = [
  {
    title: "Routing",
    field: "routingTypeDisplay",
    width: 300,
    maxWidth: 400,
  },
  {
    title: "Sign Type",
    field: "signType"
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

const prepareRows = (signaturesMap, prevKickComment2) => {
  let signatureRows = [];

  // console.log("MAP: " + signaturesMap));

  signaturesMap.map((signature, index) => {
    const oqesList = signature ? showOQEDetails(signature) : null;

    let routingName = signature.signature.routingType; //Default, next check if it's in WELD INT OR FINAL routing and if so append with Layer count".

    /*    
       CGOLDM-2028 P1 Special grouping display for WELD INT OR FINAL, INT LAYER INSPECTION, and INT KICK CORRECTED
       Consolidated to common cpjUtil function to handle all special cases that need Layer numbers added to name.  This includes PLY LAYER and PLY CHECK routings
    */
    routingName = getSpecialRoutingName(routingName, signature)

    //For Admin Update we only want to show the Signed Records ("S") and Prev Records ("P") that are not kicked and also show all Pending Kick Records.
    if (
      ((signature.signature.signType === "S" ||
        signature.signature.signType === "P") &&
        signature.signature.kicked !== "K") ||
      (signature.signature.signType === "K" &&
        signature.signature.pending === "P")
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
        subRoute: signature.signature.subRoute,
        dateTime: formattedDate,
        comments: signature.signature.comments,
        badge: signature.signature.badge,
        signType: signature.signature.signType,
        details: oqesList,
        oqes: signature.oqes,
        oqesCollection: signature.oqesCollection,
        signatureID: signature.signature.id,
        correctiveSignerId: signature.signature.correctiveSignerId,
        correctiveSignerBadge: signature.signature.correctiveSignerBadge,
        xrefId: signature.signature.xrefId,
        xrefSeq: signature.signature.xrefSeq
      });
    }
  });

  return signatureRows;
};

const PrepAndShowAdminUpdateTable = ({
  signatures,
  updateRecordToKick,
  updateRecordToPrev,
  clearUnnecessaryRecords
}) => {
  const rows = prepareRows(signatures);

  return (
    <>
      <AdminUpdateTable
        tableTitle="Signatures"
        header={signaturesTableHeader}
        rows={rows}
        detailsTT="Show Details Objective Quality Evidence"
        sortable={false}
        searchable={false}
        showToolBar={false}
        updateRecordToKick={updateRecordToKick}
        updateRecordToPrev={updateRecordToPrev}
        clearUnnecessaryRecords={clearUnnecessaryRecords}
      />
    </>
  );
};

PrepAndShowAdminUpdateTable.propTypes = propTypes;
PrepAndShowAdminUpdateTable.defaultProps = defaultProps;

export default PrepAndShowAdminUpdateTable;
