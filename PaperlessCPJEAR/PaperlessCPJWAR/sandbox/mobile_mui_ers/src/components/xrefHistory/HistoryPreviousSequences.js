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
import XREFSequenceCard from "./XREFSequenceCard";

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

export default function HistoryPreviousSequences({ allJSONData }) {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [defualtSequence, setDefaultSequence] = useState(
    allJSONData.sequence ? parseInt(allJSONData.sequence) : "Unknown Sequence"
  );
  const [xrefSequenceDisplay, setXREFSequenceDisplay] = useState(
    allJSONData.sequence ? allJSONData.sequence : "Unknown Sequence"
  );

  const handleClickOpen = (
    userInfo,
    ersInfo,
    ersWeldProcedures,
    ersComments,
    cpjSignatures,
    cpjGatherAllData
  ) => {
    // alert("Show me the Money!");
    setOpen(true);

    console.log("Logged in user data.  Could be useful for report?");
    console.log(userInfo);

    console.log("ERS Info, Weld Procedures and ERS Comments only below.");
    console.log(ersInfo);
    console.log(ersWeldProcedures);
    console.log(ersComments);

    console.log("*** All CPJ Signatures including all OQEs and Filler OQES");
    console.log(cpjSignatures);

    console.log(
      "*** The Rest of CPJ important stuff like routing summary and CPJ Comments.  Don't use signatures data here since there are no attached OQE values!"
    );
    console.log(cpjGatherAllData);

    console.log("Generate and open up Report Call");
    // <CPJ_ReportPDF/>
  };

  const handleClose = () => {
    setOpen(false);
  };

  const sequenceDown = () => {
    const newSequenceDisplay = xrefSequenceDisplay
      ? parseInt(xrefSequenceDisplay) - 1
      : null;

    console.log(
      "New:" + newSequenceDisplay + " Default Seq:" + defualtSequence
    );

    if (newSequenceDisplay < 1) {
      alert("New Sequence cannot be less than one");
    } else {
      setXREFSequenceDisplay(newSequenceDisplay);
    }
  };

  const sequenceUp = () => {
    const newSequenceDisplay = xrefSequenceDisplay
      ? parseInt(xrefSequenceDisplay) + 1
      : null;

    console.log(
      "New:" + newSequenceDisplay + " Default Seq:" + defualtSequence
    );
    if (newSequenceDisplay > defualtSequence) {
      alert("New Sequence cannot be higher than default xref seq.");
    } else {
      setXREFSequenceDisplay(newSequenceDisplay);
    }
  };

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
    <div className={classes.spacing}>
      <Tooltip title="View Previous Sequences" placement="left">
        <Fab
          className={classes.fab}
          onClick={() =>
            handleClickOpen(
              allJSONData.userInfo,
              allJSONData.Info,
              allJSONData.weldProcedures,
              allJSONData.comments,
              allJSONData.cpjSignatures,
              allJSONData.ebGatherAllData
            )
          }
        >
          <HistoryIcon />
        </Fab>
      </Tooltip>

      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogActions>
          <IconButton component="span" onClick={handleClose}>
            <Close />
          </IconButton>{" "}
        </DialogActions>
        <Paper className={classes.paper}>
          <Grid container wrap="nowrap" spacing={2}>
            <IconButton component="span" onClick={sequenceDown}>
              <NavigateBeforeIcon />
            </IconButton>
            <Typography variant="h6"> {xrefSequenceDisplay} </Typography>
            <IconButton component="span" onClick={sequenceUp}>
              <NavigateNextIcon />
            </IconButton>
          </Grid>

          <XREFSequenceCard xrefSequenceDisplay={xrefSequenceDisplay} allJSONData={allJSONData}/>

          {/* <Grid container wrap="nowrap" spacing={2} direction="column">
            <RoutingsOQERow label={"Routing"} labelData="ABC" />
            <RoutingsOQERow label={"Sign Type"} labelData="ABC" />
            <RoutingsOQERow label={"Sign Date"} labelData="ABC" />
          </Grid> */}
        </Paper>
      </Dialog>
    </div>
  );
}
