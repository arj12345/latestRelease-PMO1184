import React, { Component } from "react";
import Typography from "@material-ui/core/Typography";
import CustomLabel from "./CustomLabel";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";

export default class CustomLabelDataRow extends Component {
  render() {
    const { label, labelData, hideIfEmpty } = this.props;

    const BLANK = "--";

    let labelDataValue = BLANK; //Default this value to [BLANK]  if it is empty

    // console.log({ label });
    // console.log({ labelData });
    // console.log({ hideIfEmpty });
    // console.log(labelDataValue);
    // console.log(BLANK);

    if (labelData) {
      labelDataValue = labelData;
    }

    if (labelDataValue === BLANK && hideIfEmpty) {
      //If data is empty AND hideIfEmpty prop is defined then don't show anything.
      return (
        //Might be a better way of doing this but this works for now.  If data value is empty and label is required to be hidden then we return back a empty React Fragment.
        <React.Fragment></React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          {/* <br /> */}
          <Box p={1.2}>
            <Grid container direction="row" spacing={2}>
              <CustomLabel label={label} />
              <Box p={1}>
                <Typography variant="h6" color="primary">
                  {labelDataValue}
                </Typography>
              </Box>
            </Grid>
          </Box>
        </React.Fragment>
      );
    }
  }
}
