import * as React from 'react';

import { Box, Stepper, Step, StepLabel, Typography, makeStyles } from "@material-ui/core/";
import { DEACTIVATE_ROUTINGS_TIMELINE } from "../../Constants";

// activated: "Y"
// creationDate: "2022-02-22T14:19:02Z"
// currentRouting: "N"
// details: "PIP UT INSPECTION"
// displayOrder: 6
// hull: "071"
// processType: "LEADP1"
// routingType: "PIP UT INSP"
// status: "O"
// xrefId: "9BQDR"
// xrefSeq: "04"


export default function RoutingsTimeLine({ routingsSummary, processType, currentRouting, stopLightStatus }) {

  if (DEACTIVATE_ROUTINGS_TIMELINE || !routingsSummary) {
    return null;
  }

  const useStyles = makeStyles(() => ({
    root: {
      "& .MuiStepIcon-active": { color: "#00b894" },
      "& .MuiStepIcon-completed": { color: "green" },
      // "& .Mui-disabled .MuiStepIcon-root": { color: "cyan" }
    }
  }));

  const c = useStyles();

  const activeRoutings = routingsSummary ? routingsSummary.filter(routing => (routing.activated === "Y")) : [];

  const getOpenRoutingIndex = () => {

    if (currentRouting === "COMPLETE") {
      return activeRoutings.length;
    }

    let currentRoutingIndex = -1;

    activeRoutings.map((routing, index) => {
      if (routing.currentRouting === "Y") {
        currentRoutingIndex = index;
      }
    })

    return currentRoutingIndex;
  };

  const isOpenRouting = (step) => {
    return step === getOpenRoutingIndex();
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* <Stepper activeStep={getOpenRoutingIndex()} alternativeLabel> */}
      <Stepper className={c.root} activeStep={getOpenRoutingIndex()} >
        {activeRoutings.map((routing, index) => {

          if (routing.activated === "N") {
            return null;
          }

          const labelProps = {};
          if (isOpenRouting(index)) {
            labelProps.optional = (
              <Typography key={index} variant="caption" style={{ color: "#00b894" }}>
                OPEN
              </Typography>
            );

            // labelProps.error = true;
          }
          return (
            <Step key={routing.routingType}>
              <StepLabel key={routing.routingType} {...labelProps}>{routing.details}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
    </Box>
  );
}
