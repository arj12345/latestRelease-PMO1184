import React from "react";
import ERSTables from "../customShared/ERSTables";
import { P1_WELDINT_OR_FINAL, P1_INT_LAYER_INSPECTION, P1_INT_KICK_CORRECTED } from "../../Constants";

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

const prepareRows = (routingsSummary, currentLayer) => {
  let routingsSummaryRows = [];

  routingsSummary.map((routing, index) => {

    // let routingName = routing.routingType; //OQE ID, always caps and doesn't change

    let routingName = routing.details; //OQE Displayname, can change in DB without impacting code
    
    const isCurrentRouting = routing.currentRouting === "Y" ? "Y" : "";

    //CGOLDM-2028 P1 display special Weld Layer to routing name.  The below 3 routings are grouped together 
    if (currentLayer && (routingName === P1_WELDINT_OR_FINAL || routingName === P1_INT_LAYER_INSPECTION || routingName === P1_INT_KICK_CORRECTED)) {
      routingName = `${routingName} (WL${currentLayer})`
    }

    if (routing.activated === "Y") {
      routingsSummaryRows.push({
        key: index,
        routingType: routingName,
        status: routing.status,
        currentRouting: isCurrentRouting
        // hullNumber: routing.hullNumber
      });
    }
  });

  return routingsSummaryRows;
};

const PrepAndShowRoutingsSummaryTable = ({ summaryData, currentLayer }) => {
  const rows = prepareRows(summaryData, currentLayer);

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
