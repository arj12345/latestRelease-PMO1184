import { Typography } from "@material-ui/core";
import { Divider, Grid } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import RoutingCard from "../components/RoutingCard";

let commentEntryLocal = "";

const Routings = props => {
  const { routings } = props;

  let title = "Routings";

  if (props.routings) {
    title = "Routings (" + props.routings.length + ")";
  }

  if (props.routings) {
    return (
      <>
        <Divider />
        <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
          <ExpansionPanelSummary
            expandIcon={<ExpandMoreIcon style={{ color: "white" }} />}
            style={{ backgroundColor: "#103859", color: "white" }}
          >
            <CallSplitIcon style={{ marginRight: "10px" }} />
            <Typography variant="h6"> {title}</Typography>
          </ExpansionPanelSummary>
          <Grid container direction="column">
            {props.routings.map((routing, index) => (
              <RoutingCard
                key={index}
                operation={routing.operation}
                status={routing.status}
                dateCompleted={routing.dateCompleted}
                signatures={routing.signatures}
              />
            ))}
          </Grid>
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default Routings;
