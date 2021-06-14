import { Typography } from "@material-ui/core";
import { Grid } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import RoutingsTable from "./RoutingsTable";
import PrepAndShowRoutingsTable from "./PrepAndShowRoutingsTable";
import RoutingsTableFixedSize from "./RoutingsTableFixedSize";
import RoutingCard from "./RoutingCard";
import Tooltip from "@material-ui/core/Tooltip";

const Routings = ({ routings }) => {
  const routingsLength = routings ? routings.length : 0;

  const title = "Electronic Desktop Routings (" + routingsLength + ")";

  const routingsTableHeader = [
    "Operation",
    "Status",
    "Date Completed",
    "Badge",
    "Name",
    "Non Weld Ind",
    "Reject Doc",
    "Additional Requirements",
    "Objective Quality Evidence (OQE)"
  ];

  return (
    <>
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary
          expandIcon={
            <Tooltip title="Hide/Show" placement="bottom">
              <ExpandMoreIcon />
            </Tooltip>
          }
        >
          <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>
        </ExpansionPanelSummary>
        {routings ? (
          <PrepAndShowRoutingsTable routings={routings} />
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default Routings;
