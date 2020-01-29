import { Typography, Box } from "@material-ui/core";
import { Divider } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import GroupWork from "@material-ui/icons/GroupWork";
import React from "react";
import RoutingCard from "../components/RoutingCard";
import { makeStyles } from '@material-ui/core/styles';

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
        <Box p={3}>
          <ExpansionPanel defaultExpanded>
            <ExpansionPanelSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
            >
              <GroupWork />
              <Typography variant="inherit"> {title}</Typography>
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
