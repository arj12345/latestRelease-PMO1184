import { Typography } from "@material-ui/core";
import { Grid } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import RoutingsTable from "./RoutingsTable";
import PrepAndShowRoutingsSummaryTable from "./PrepAndShowRoutingsSummaryTable";
import RoutingsTableFixedSize from "./RoutingsTableFixedSize";
import RoutingCard from "./RoutingCard";

const RoutingsSummary = ({ routingsSummary }) => {
  //const routingsLength = routings ? routings.length : 0;

  const title = "Routings Summary"; // (" + routingsLength + ")";

  return (
    <>
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary
          expandIcon={<ExpandMoreIcon/>}
        >
          <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>
        </ExpansionPanelSummary>
        {routingsSummary ? (
          <PrepAndShowRoutingsSummaryTable summaryData={routingsSummary} />
        ):null}
      </ExpansionPanel>
    </>
  );
};

export default RoutingsSummary;