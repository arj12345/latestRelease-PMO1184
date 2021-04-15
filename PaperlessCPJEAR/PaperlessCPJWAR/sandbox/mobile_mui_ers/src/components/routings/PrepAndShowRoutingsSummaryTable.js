import React from "react";
import ERSTables from "../customShared/ERSTables";

const propTypes = {};
const defaultProps = {};

const routingsSummaryTableHeader = [
  {
    title: "Routing",
    field: "routingType",
    width: "50%",
  },
  {
    title: "Status",
    field: "status"
  },
  {
    title: "Current Routing",
    field: "currentRouting"
  }
];

const prepareRows = routingsSummaryMap => {
  let routingsSummaryRows = [];

  routingsSummaryMap.map((summaryData, index) => {
    //Format the date coming from the server from GMT to easier to read local time.
    // const formattedDate = convertUTCDateToLocalDate(
    //   new Date(summaryData.dateTime)
    // );

    // console.log(summaryData);

    const currentRoutingDisplay = summaryData.currentRouting === "Y" ? "Y" : "";

    if (summaryData.activated === "Y") {
      routingsSummaryRows.push({
        key: index,
        routingType: summaryData.routingType,
        status: summaryData.status,
        currentRouting: currentRoutingDisplay
        // hullNumber: summaryData.hullNumber
      });
    }
  });

  return routingsSummaryRows;
};

// const convertUTCDateToLocalDate = date => {
//   const localDate = new Date(date.getTime() + date.getTimezoneOffset() * 60 * 1000);

//   const offset = date.getTimezoneOffset() / 60;
//   const hours = date.getHours();

//   localDate.setHours(hours + offset);

//   return localDate.toLocaleString();
// };

const PrepAndShowRoutingsSummaryTable = ({ summaryData }) => {
  const rows = prepareRows(summaryData);

  return (
    <>
      <ERSTables
        tableTitle="Routings Summary"
        header={routingsSummaryTableHeader}
        rows={rows}
        detailsTT="Show Routing Details"
      />
    </>
  );
};

PrepAndShowRoutingsSummaryTable.propTypes = propTypes;
PrepAndShowRoutingsSummaryTable.defaultProps = defaultProps;

export default PrepAndShowRoutingsSummaryTable;
