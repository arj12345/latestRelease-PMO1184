import { Grid } from "@material-ui/core/";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";

const OQECard = ({ label, value, legacyName }) => {
  return (
    <>
      <Grid item xs={12}>
        <font>
          {label} : {value} {legacyName}
        </font>
      </Grid>
    </>
  );
};

export default OQECard;
