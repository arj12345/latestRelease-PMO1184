import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import React from "react";
// import RoutingsLabel from "./RoutingsLabel";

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

const AttachmentsOQERow = ({count, label, longLabel, hideIfEmpty }) => {

  const hideOQETag = label.slice(-2)

  const classes = useStyles();

    return (
      <>

        {/* <Tooltip
          classes={{
            tooltip: classes.customTooltip,
            arrow: classes.customArrow
          }}
          arrow
          title={longLabel ? longLabel : label} placement="top"> */}
          <Box p={1}>
            <Grid key={label} container direction="row" spacing={1}>
              {/* <RoutingsLabel label={label} /> */}
              {/* <Box p={1}> */}
                <Typography style={{ fontSize: ".8rem", wordBreak: "break-all" }}>
                  {count}. {longLabel}
                </Typography>
              {/* </Box> */}
            </Grid>
          </Box>
        {/* </Tooltip> */}
      </>
    );
  }

export default AttachmentsOQERow;
