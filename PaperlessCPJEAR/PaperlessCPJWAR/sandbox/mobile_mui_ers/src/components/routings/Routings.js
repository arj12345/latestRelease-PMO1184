import { Typography } from "@material-ui/core";
import { Grid } from "@material-ui/core/";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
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
      <Accordion defaultExpanded style={{ marginTop: "10px" }}>
        <AccordionSummary
          expandIcon={
            <Tooltip title="Hide/Show" placement="bottom">
              <ExpandMoreIcon />
            </Tooltip>
          }
        >
          <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>
        </AccordionSummary>
        {routings ? (
          <PrepAndShowRoutingsTable routings={routings} />
        ) : null}
      </Accordion>
    </>
  );
};

export default Routings;
