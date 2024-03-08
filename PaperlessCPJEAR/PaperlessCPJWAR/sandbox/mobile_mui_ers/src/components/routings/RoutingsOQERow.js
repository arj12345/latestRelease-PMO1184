import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import React from "react";
import RoutingsLabel from "./RoutingsLabel";

const useStyles = makeStyles(() => ({
  customTooltip: {
    // backgroundColor: "rgba(220, 0, 78, 0.8)",
    // backgroundColor: "black",
    backgroundColor: "#5F5F5F",
    fontSize: "1rem",
    font: "serif",
  },
  customArrow: {
    color: "red"
  }
}));

const RoutingsOQERow = ({ label, longLabel, labelData, hideIfEmpty }) => {

  const BLANK = "--";

  const labelDataValue = labelData ? labelData : BLANK;

  const hideOQETag = label.slice(-2)

  const classes = useStyles();

  if ((labelDataValue === BLANK && hideIfEmpty) || hideOQETag === "_H") {
    //If data is empty AND hideIfEmpty prop is defined then don't show anything.
    return (
      //Might be a better way of doing this but this works for now.  If data value is empty and label is required to be hidden then we return back a empty React Fragment.
      null
    );
  } else {
    return (
      <>

        <Tooltip
          classes={{
            tooltip: classes.customTooltip,
            arrow: classes.customArrow
          }}
          arrow
          title={longLabel ? longLabel : label} placement="top">
          <Box p={1.2}>
            <Grid key={label + labelDataValue} container direction="row" spacing={2}>
              <RoutingsLabel label={label} />
              <Box p={1}>
                <Typography style={{ fontSize: "12px", wordBreak: "break-all" }}>
                  {labelDataValue}
                </Typography>
              </Box>
            </Grid>
          </Box>
        </Tooltip>
      </>
    );
  }
};

export default RoutingsOQERow;
