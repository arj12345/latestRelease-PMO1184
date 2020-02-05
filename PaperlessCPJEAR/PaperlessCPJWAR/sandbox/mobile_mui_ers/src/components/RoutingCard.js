import { Grid } from "@material-ui/core/";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import "./RoutingCard.css";
import OQECard from "./OQECard";
import CustomLabelDataRow from "./CustomLabelDataRow";

import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import GroupWork from "@material-ui/icons/GroupWork";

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

  let labelName = null;
  let legacyName = null;
  let value = null;
  let oqeSize = null;

  let oqes = [];

  if (signatures) {
    // console.log(signatures);
    sigStatus = signatures[0].sigStatus;
    date = signatures[0].date;
    name = signatures[0].name;
    badge = signatures[0].badge;
    additionalInformation = signatures[0].additionalInfo;

    if (signatures[0].oqeFieldData) {
      oqeSize = signatures[0].oqeFieldData.length;
      oqes = signatures[0].oqeFieldData;
      labelName = signatures[0].oqeFieldData[0].labelName;
      legacyName = signatures[0].oqeFieldData[0].legacyName;
      value = signatures[0].oqeFieldData[0].value;
    }
  }

  if (signatures) {
    return (
      <div className="alignContent">
        <Grid container spacing={1}>
          <ExpansionPanel>
            <ExpansionPanelSummary
              expandIcon={<ExpandMoreIcon />}
              // aria-controls="panel1a-content"
              // id="panel1a-header"
            >
              <Grid container item xs={12} spacing={2}>
                <Grid item xs={3}>
                  <font className="operationSigned">
                    <b>{operation}</b>
                  </font>
                </Grid>
                <Grid item xs={1}>
                  <font className="operationSigned">Status: {status}</font>
                </Grid>
                <Grid item xs={2}>
                  <font className="extraDetails">
                    Date Completed: {dateCompleted}
                  </font>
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
              </Grid>
            </ExpansionPanelSummary>

            <Grid item xs={12}>
              <font className="additionalInfo">Number of OQE's: {oqeSize}</font>
            </Grid>
            <Grid item xs={12}>
              <Grid container item xs={12} spacing={1}>
                {oqes.map((oqe, i) => (
                  <Grid item xs={3}>
                    <CustomLabelDataRow
                      label={oqe.labelName}
                      labelData={oqe.value}
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <CustomLabelDataRow
                label="Additional Information"
                labelData={additionalInformation}
                hideIfEmpty="true"
              />
            </Grid>
          </ExpansionPanel>
        </Grid>
      </div>
    );
  } else
    return (
      <div className="alignContent">
        <Grid container spacing={1}>
          <Grid container item xs={12} spacing={2}>
            <Grid item xs={3}>
              <font className="operationUnSigned">
                <b>{operation}</b>
              </font>
            </Grid>
            <Grid item xs={1}>
              <font className="badgeSG">Status: {status}</font>
            </Grid>
            <Grid item xs={2}>
              <font className="extraDetails">
                Date Completed: {dateCompleted}
              </font>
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
          </Grid>
        </Grid>
      </div>
    );
}
