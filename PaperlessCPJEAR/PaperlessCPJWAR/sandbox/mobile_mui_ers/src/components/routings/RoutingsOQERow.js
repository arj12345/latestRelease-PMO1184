import React, { Component } from "react";
import Typography from "@material-ui/core/Typography";
import RoutingsLabel from "./RoutingsLabel";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";

const RoutingsOQERow = ({ label, labelData, hideIfEmpty }) => {

  const BLANK = "--";

  const labelDataValue = labelData ? labelData : BLANK;

  const hideOQETag = label.slice(-2)

  if ((labelDataValue === BLANK && hideIfEmpty) || hideOQETag === "_H") {
    //If data is empty AND hideIfEmpty prop is defined then don't show anything.
    return (
      //Might be a better way of doing this but this works for now.  If data value is empty and label is required to be hidden then we return back a empty React Fragment.
      null
    );
  } else {
    return (
      <>
        <Box p={1.2}>
          <Grid key={label+labelDataValue} container direction="row" spacing={2}>
            <RoutingsLabel label={label} />
            <Box p={1}>
              <Typography style={{ fontSize: "12px", wordBreak: "break-all" }}>
                {labelDataValue}
              </Typography>
            </Box>
          </Grid>
        </Box>
      </>
    );
  }
};

export default RoutingsOQERow;
