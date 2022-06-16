import { Typography } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import Tooltip from "@material-ui/core/Tooltip";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import TrafficIcon from '@material-ui/icons/Traffic';
import React from "react";
import PrepAndShowRoutingsSummaryTable from "./PrepAndShowRoutingsSummaryTable";
import { POLY, DEACTIVATE_ROUTINGS_SUMMARY } from "../../Constants";

const RoutingsSummary = ({ routingsSummary, processType, stopLightStatus, bayDesignReqs}) => {

  if (DEACTIVATE_ROUTINGS_SUMMARY || !routingsSummary) {
    return null;
  }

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


  let filteredSummary
  // if there is no exclusion inspection, we want to hide the IV routing since it wont be applicable
  if(processType === "LEADP1" || processType === "LEADB4"){
    const exclusionValue = bayDesignReqs.leadInstallReq.exclusionInspPanelSide
    if (!exclusionValue) {
      filteredSummary = routingsSummary.filter(record => !(record.routingType === "BURN JS IV INSP") && !(record.routingType === "PIP IV INSP"));
    }
  }

  if(filteredSummary){
    routingsSummary = filteredSummary
  }

  return (
    <>
      {/* <Grid item xs={3}> */}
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
            {(processType === POLY) ? (
              <Tooltip title="Stop Light Status" placement="bottom">
                <TrafficIcon style={{ marginLeft: "7px", color: stopLightIconColor }} />
              </Tooltip>
            ) : null}
          </AccordionSummary>
          {routingsSummary ? (
            <PrepAndShowRoutingsSummaryTable summaryData={routingsSummary} />
          ) : null}
        </Accordion>
      {/* </Grid> */}
    </>
  );
};

export default RoutingsSummary;