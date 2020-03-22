import React from "react";
import RoutingsOQERow from "./RoutingsOQERow";
import ERSTables from "../customShared/ERSTables";

const propTypes = {};
const defaultProps = {};

const routingsTableHeader = [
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
  { title: "Non Weld Ind", field: "nwi" },
  {
    title: "Reject Doc",
    field: "rejectDoc",
    cellStyle: {
      width: 5
    },
    headerStyle: {
      width: 5
    }
  },
  { title: "OQEs", field: "oqe" },
  // { title: "Objective Quality Evidence (OQE)", field: "oqe" },
  {
    title: "Additional Requirements",
    field: "additionalReq",
    cellStyle: {
      width: 300,
      minWidth: 300,
      fontSize: "11px" //Reduce the size of the additiona requirements to better fit inside of table cell.
    },
    headerStyle: {
      width: 300,
      minWidth: 300
      // fontSize: "6px"
    }
  }
];

const getOQEDetails = oqesMap => {
  let oqeStringBuffer = [];

  // console.log("OQE Data Map Preparation:" + oqesMap)
  if (oqesMap) {
    oqesMap.map((oqe, index) => {
      oqeStringBuffer.push(
        <RoutingsOQERow
          key={index}
          label={oqe.labelName}
          labelData={oqe.value}
        />
      );
      // oqeStringBuffer.push(oqe.labelName + ": " + oqe.value + ", \n");
    });
  }

  // console.log(oqeStringBuffer);

  return oqeStringBuffer;
};

const prepareRows = routingsMap => {
  let routingsRows = [];

  // console.log("Routing Rows");
  // console.log(routingsMap);

  routingsMap.map((routing, index) => {
    if (routing.signatures) {
      routing.signatures.map((signature, index) => {
        const oqesList = getOQEDetails(signature.oqeFieldData);

        const oqeCount = signature.oqeFieldData
          ? signature.oqeFieldData.length
          : "0"; //Zero OQEs found for this signature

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

const PrepAndShowRoutingsTable = ({ routings }) => {
  const rows = prepareRows(routings);

  return (
    <>
      <ERSTables
        tableTitle="Routings"
        header={routingsTableHeader}
        rows={rows}
        detailsTT="Show Details Objective Quality Evidence"
      />
    </>
  );
};

PrepAndShowRoutingsTable.propTypes = propTypes;
PrepAndShowRoutingsTable.defaultProps = defaultProps;

export default PrepAndShowRoutingsTable;
