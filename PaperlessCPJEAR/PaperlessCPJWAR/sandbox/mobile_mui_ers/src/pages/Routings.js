import { Typography, Box } from "@material-ui/core";
import { Divider } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import GroupWork from "@material-ui/icons/GroupWork";
import React from "react";
import RoutingCard from "../components/RoutingCard";

let commentEntryLocal = "";

const Routings = props => {
  const { routings } = props;

  let title = "Routings";

  console.log("Routings", routings);

  if (props.routings) {
    title = "Routings (" + props.routings.length + ")";
  }

  if (props.routings) {
    return (
      <>
        <Box p={2}>
          <ExpansionPanel defaultExpanded>
            <ExpansionPanelSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
            >
              <GroupWork />
              <Typography variant="header"> {title}</Typography>
            </ExpansionPanelSummary>

            <Divider />

            {props.routings.map((routing, i) => (
              <RoutingCard
                operation={routing.operation}
                status={routing.status}
                dateCompleted={routing.dateCompleted}
                signatures={routing.signatures}
              />

              //   console.log(routing)
            ))}
          </ExpansionPanel>
        </Box>
      </>
    );
  } else {
    return null;
  }
};

export default Routings;
