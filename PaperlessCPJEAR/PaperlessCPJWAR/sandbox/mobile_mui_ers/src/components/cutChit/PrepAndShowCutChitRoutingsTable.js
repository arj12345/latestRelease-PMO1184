import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import CutChitTable from "./CutChitTable";
import { Grid } from "@material-ui/core/";
import CutChitCPJSignatures from "./CutChitCPJSignatures";

const propTypes = {};
const defaultProps = {};

const signaturesTableHeader = [
  {
    title: "Operation",
    field: "operation"
  },
  {
    title: "Status",
    field: "status"
  },
  { title: "Date Completed", field: "dateCompleted" },
  {
    title: "Badge",
    field: "badge"
  },
  {
    title: "Name",
    field: "name"
  },
  { title: "OQEs", field: "oqe" },
  // { title: "Objective Quality Evidence (OQE)", field: "oqe" },
  {
    title: "Additional Requirements",
    field: "additionalReq",
    cellStyle: {
      width: 300,
      minWidth: 300
      // fontSize: "11px" //Reduce the size of the additiona requirements to better fit inside of table cell.
    },
    headerStyle: {
      width: 300,
      minWidth: 300
      // fontSize: "6px"
    }
  }
];

const getOQEDetails = oqesMap => {
  return (
    <>
      <Grid item xs={12}>
        <Grid container item xs={12} spacing={1}>
          {oqesMap.map((oqe, index) => (
            <Grid key={index} item xs={3}>
              <RoutingsOQERow
                key={index}
                label={oqe.labelName}
                labelData={oqe.value}
              />
            </Grid>
          ))}
        </Grid>
      </Grid>
    </>
  );
};

const prepareRows = routingsMap => {
  let routingsRows = [];

  // console.log("Routing Rows");
  // console.log(routingsMap);

  routingsMap.map((routing, index) => {
    if (routing.signatures) {
      routing.signatures.map((signature, index) => {
        const oqesList = signature.oqeFieldData
          ? getOQEDetails(signature.oqeFieldData)
          : null;

        const oqeCount = signature.oqeFieldData
          ? signature.oqeFieldData.length
          : ""; //Zero OQEs found for this signature

        routingsRows.push({
          key: index,
          operation: routing.operation,
          // routing.status,
          status: signature.sigStatus,
          dateCompleted: routing.dateCompleted,
          badge: signature.badge,
          name: signature.name,
          nwi: signature.nonWeldInd,
          additionalReq: signature.additionalInfo,
          rejectDoc: signature.rejectDoc,
          oqe: oqeCount,
          details: oqesList
        });
      });
    } else {
      //No Signatures yet for this routing, set operation and status only
      routingsRows.push({
        operation: routing.operation,
        status: routing.status
      });
    }
  });

  return routingsRows;
};

const PrepAndShowCutChitRoutingsTable = ({
  routings,
  updateRecordToKick,
  updateRecordToPrev,
  updateRecordToOpen,
  clearUnnecessaryRecords
}) => {
  const rows = prepareRows(routings);

  return (
    <>
      <CutChitTable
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
      />
    </>
  );
};

PrepAndShowCutChitRoutingsTable.propTypes = propTypes;
PrepAndShowCutChitRoutingsTable.defaultProps = defaultProps;

export default PrepAndShowCutChitRoutingsTable;
