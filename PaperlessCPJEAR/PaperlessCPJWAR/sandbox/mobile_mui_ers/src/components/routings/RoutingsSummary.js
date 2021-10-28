import { Typography } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Tooltip from "@material-ui/core/Tooltip";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import TrafficIcon from '@material-ui/icons/Traffic';
import React from "react";
import PrepAndShowRoutingsSummaryTable from "./PrepAndShowRoutingsSummaryTable";
import {POLY} from "../../Constants";

const RoutingsSummary = ({ routingsSummary, processType, stopLightStatus }) => {

  // const title = `${processType} Mobile Routing Status`;
  const title = `Mobile Routing Status`;

  let stopLightIconColor = "gray";

  switch (stopLightStatus) {
    case "GREEN":
      stopLightIconColor = `green`;
      break;
      case "YELLOW":
      stopLightIconColor = `#FDDA16`;  //RoadSide Yellow
      // stopLightIconColor = `#FEDD00`;  //Banana Yellow
      // stopLightIconColor = `#EAAA00`;  //Mustard Yellow
      break;
    case "RED":
      stopLightIconColor = `red`;
      break;
    default:
      break;
  }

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
          {(processType === POLY) ? (
            <Tooltip title="Stop Light Status" placement="bottom">
            <TrafficIcon style={{ marginLeft: "7px", color: stopLightIconColor }} />
          </Tooltip>
          ):null}
        </ExpansionPanelSummary>
        {routingsSummary ? (
          <PrepAndShowRoutingsSummaryTable summaryData={routingsSummary} />
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default RoutingsSummary;