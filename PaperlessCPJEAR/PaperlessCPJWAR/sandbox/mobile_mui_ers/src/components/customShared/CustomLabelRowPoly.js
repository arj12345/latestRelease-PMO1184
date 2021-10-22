import React, { Component } from "react";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";
import InputLabel from "@material-ui/core/InputLabel";
import { withStyles } from "@material-ui/core/styles";

const StyleFormLabel = withStyles({
  root: {
    color: "#25274D",
    // width: 275,
    border: 1,
    fontSize: "16px",
    fontWeight: "500",
    marginBlockStart: "0em",
    marginBlockEnd: "0em",
    marginInlineStart: "0px",
    marginInlineEnd: "0px",
    boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)",
    textAlign: "right",
    paddingTop: ".7em",
    paddingBottom: ".7em",
    paddingRight: ".7em",
    // marginLeft: "15px",
    // background: "#ECF0F1",
  }
})(InputLabel);

const CustomLabelRowPoly = ({ label, labelData, hideIfEmpty, customColor, longerLabel }) => {
  const BLANK = "--";

  const labelWidth = (longerLabel ? 275 : 160)  //To help maximize fiting the labels, allow for larger labels lengths when required, default is smaller length.
  // const labelWidth = (label.length > 23 ? 275 : 150)  //To help maximize fiting the labels + labelData nicely on screen adjust base on lenght of labels.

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
        <Box p={.25}>
          <Grid container>
            <Grid item>
              <StyleFormLabel style={{ background: labelBackgroundColor, width : labelWidth }}>{label}</StyleFormLabel>
            </Grid>
            <Grid item>
              <div
                style={{
                  fontFamily: "Roboto",
                  fontSize: "16px",
                  marginTop: "7px",
                  marginLeft: "10px",
                  marginRight: "2em",
                }}
              >
                {labelDataValue}
              </div>
            </Grid>
          </Grid>
        </Box>
      </>
    );
  }
};

export default CustomLabelRowPoly;
