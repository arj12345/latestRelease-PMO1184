import { makeStyles } from "@material-ui/core/styles";
import Fab from "@material-ui/core/Fab";
import HistoryIcon from "@material-ui/icons/History";
import Tooltip from "@material-ui/core/Tooltip";
import Dialog from "@material-ui/core/Dialog";
import Typography from "@material-ui/core/Typography";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import Close from "@material-ui/icons/Close";
import InfoIcon from "@material-ui/icons/Info";
import React, { useState } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import IconButton from "@material-ui/core/IconButton";
import NavigateBeforeIcon from "@material-ui/icons/NavigateBefore";
import NavigateNextIcon from "@material-ui/icons/NavigateNext";

const useStyles = makeStyles(theme => ({
  spacing: {
    position: "fixed",
    bottom: theme.spacing(11),
    right: theme.spacing(2)
  },
  fab: {
    color: "white",
    backgroundColor: "#33d9b2",
    "&:hover": {
      backgroundColor: "#218c74"
    }
  }
}));

export default function XREFSequenceCard({xrefSequenceDisplay, allJSONData }) {
  const classes = useStyles();

 const allCPJComments = allJSONData ? allJSONData.comments : "";

 console.log("CPJ Comments");
 console.log(allCPJComments);

 console.log("Current Displayed sequence Number");
 console.log(xrefSequenceDisplay)

  // console.log(allJSONData);

  // xref={propsData.xref}
  // xrefSequence={propsData.sequence}
  // userInfo={propsData.userInfo}
  // currentRoutingCPJ={propsData.currentRoutingCPJ}
  // info={propsData.Info}
  // comments={propsData.comments}
  // weldProcedures={propsData.weldProcedures}
  // ebGatherAllData={propsData.ebGatherAllData}
  // cpjSignatures={propsData.cpjSignatures}

  return (
    <>
      <Paper className={classes.paper}>
        <Grid container wrap="nowrap" spacing={2} direction="column">
          <RoutingsOQERow label={"Routing"} labelData="Comments..................ABC" />
          <RoutingsOQERow label={"Sign Type"} labelData="ABC" />
          <RoutingsOQERow label={"Sign Date"} labelData="ABC" />
        </Grid>
      </Paper>
    </>
  );
}
