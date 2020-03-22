import { Typography } from "@material-ui/core";
import { Grid } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import RoutingsTable from "../customShared/RoutingsTable";
import PrepAndShowRoutingsTable from "../customShared/PrepAndShowRoutingsTable";
import RoutingsTableFixedSize from "./RoutingsTableFixedSize";
import RoutingCard from "./RoutingCard";

const Routings = ({ routings }) => {
  const routingsLength = routings ? routings.length : 0;

  const title = "Routings (" + routingsLength + ")";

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
          expandIcon={<ExpandMoreIcon style={{ color: "white" }} />}
          style={{ backgroundColor: "#103859", color: "white" }}
        >
          <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>
        </ExpansionPanelSummary>
        {routings ? (
          <Grid container direction="column">
            {routings.map((routing, index) => (
              <RoutingCard
                key={index}
                operation={routing.operation}
                status={routing.status}
                dateCompleted={routing.dateCompleted}
                signatures={routing.signatures}
              />
            ))}

            {/* Table #1 with OQE's fitting into table Cell */}
            <RoutingsTable headings={routingsTableHeader} map={routings} />

            {/* Table #2 with OQE details showing up as popup dialog */}
            <RoutingsTableFixedSize headings={routingsTableHeader} map={routings} />

            {/* Table #3 with OQE details showing up as details expanded underneath */}
            <PrepAndShowRoutingsTable routings={routings}/>
          </Grid>
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default Routings;
