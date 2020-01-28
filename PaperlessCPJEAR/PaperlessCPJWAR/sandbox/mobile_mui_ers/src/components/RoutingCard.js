import { makeStyles } from "@material-ui/core/styles";
import { Avatar, Box, Grid, Divider } from "@material-ui/core/";
import React from "react";
import "./RoutingCard.css";

const useStyles = makeStyles(theme => ({
  root: {
    display: "flex",
    "& > *": {
      margin: theme.spacing(1)
    }
  },
  sequenceDefault: {
    backgroundColor: "#B22222" //FireBrick
  },
  sequenceOne: {
    backgroundColor: "#3498db"
  },
  sequenceTwo: {
    backgroundColor: "#2ecc71"
  },
  sequenceThree: {
    backgroundColor: "#9b59b6"
  }
}));

export default function RoutingCard({
  operation,
  status,
  dateCompleted,
  signatures
}) {
  const classes = useStyles();

  let sigStatus = null;
  let date = null;
  let name = null;
  let badge = null;
  let additionalInformation = null;

  if (signatures) {
    console.log(signatures);
    sigStatus = signatures[0].sigStatus;
    date = signatures[0].date;
    name = signatures[0].name;
    badge = signatures[0].badge;
    additionalInformation = signatures[0].additionalInfo;
  }

  return (
    <div className="alignContent">
      {/* <font className="nameSG">
        <b>{operation}</b>
      </font>

      <font className="badgeSG">Status: {status}</font>
      <font className="extraDetails">Date Completed: {dateCompleted}</font>
      <font className="extraDetails">Status: {sigStatus}</font>
      <font className="extraDetails">Username: {name}</font>
      <font className="extraDetails">Date: {date}</font>
      <font className="extraDetails">Badge: {badge}</font>
      <br />
      <font className="additionalInfo">
        Additional Info: {additionalInformation}
      </font>
      <br />
      <br /> */}

      <Grid container spacing={1}>
        <Grid container item xs={12} spacing={2}>
        <Grid item xs={2}>
          <font className="nameSG">
            <b>{operation}</b>
          </font>
        </Grid>
        <Grid item xs={1}>
          <font className="badgeSG">Status: {status}</font>
        </Grid>
        <Grid item xs={2}>
          <font className="extraDetails">Date Completed: {dateCompleted}</font>
        </Grid>
        <Grid item xs={1}>
          <font className="extraDetails">Status: {sigStatus}</font>
        </Grid>
        <Grid item xs={2}>
          <font className="extraDetails">Username: {name}</font>
        </Grid>
        <Grid item xs={1}>
          <font className="extraDetails">Date: {date}</font>
        </Grid>
        <Grid item xs={1}>
          <font className="extraDetails">Badge: {badge}</font>
        </Grid>
        <Grid item xs={12}>
        <font className="additionalInfo">
        Additional Info: {additionalInformation}
      </font>        </Grid>
        </Grid>
      </Grid>
    </div>
  );
}
