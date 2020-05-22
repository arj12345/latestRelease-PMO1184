import React, { Component } from "react";
import Typography from "@material-ui/core/Typography";
import CustomLabel from "./CustomLabel";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";

const CustomLabelDataRow = ({ label, labelData, hideIfEmpty, customColor }) => {
  const BLANK = "--";

  const labelDataValue = labelData ? labelData : BLANK;

  const labelBackgroundColor = customColor ? customColor : "#ECF0F1";

  if (labelDataValue === BLANK && hideIfEmpty) {
    //If data is empty AND hideIfEmpty prop is defined then don't show anything.
    return (
      //Might be a better way of doing this but this works for now.  If data value is empty and label is required to be hidden then we return back a empty React Fragment.
      null
    );
  } else {
    return (
      <>
        <Box p={1.2}>
          <Grid container>
            <Grid item>
              <CustomLabel label={label} color={labelBackgroundColor} />
            </Grid>
            <Grid item>
              {/* <Typography
                style={{
                  fontSize: "16px",
                  marginLeft: "10px",
                  marginBlockStart: "0em",
                  marginBlockEnd: "0em",
                  marginInlineStart: "0px",
                  marginInlineEnd: "0px",
                }}
              > */}
              <div
                style={{
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  marginTop: "7px",
                  marginLeft: "10px",
                  // marginBlockStart: "0em",
                  // marginBlockEnd: "0em",
                  // marginInlineStart: "0px",
                  // marginInlineEnd: "0px",
                }}
              >
                {labelDataValue}
                </div>
              {/* </Typography> */}
            </Grid>
          </Grid>
        </Box>
      </>
    );
  }
};

export default CustomLabelDataRow;
