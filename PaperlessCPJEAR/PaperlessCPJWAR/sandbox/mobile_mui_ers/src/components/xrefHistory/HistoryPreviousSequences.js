import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import Fab from "@material-ui/core/Fab";
import Grid from "@material-ui/core/Grid";
import IconButton from "@material-ui/core/IconButton";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import Close from "@material-ui/icons/Close";
import HistoryIcon from "@material-ui/icons/History";
import NavigateBeforeIcon from "@material-ui/icons/NavigateBefore";
import NavigateNextIcon from "@material-ui/icons/NavigateNext";
import React, { useState } from "react";
import notify, { ERROR } from "../../components/alerts/notifier";
import CPJJoint from "../customShared/CPJJoint";
import XREFSequenceCard from "./XREFSequenceCard";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Switch from "@material-ui/core/Switch";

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
  const joint = new CPJJoint(allJSONData.xref);

  const [open, setOpen] = useState(false);
  const [defaultSequence, setDefaultSequence] = useState(
    allJSONData.sequence ? parseInt(allJSONData.sequence) : "Unknown Sequence"
  );
  const [xrefSequenceDisplay, setXREFSequenceDisplay] = useState(
    allJSONData.sequence ? allJSONData.sequence : "Unknown Sequence"
  );

  const [cpjSignaturesBySeq, setCPJSignaturesBySeq] = useState([]);
  const [cpjRoutingsSummaryBySeq, setRoutingSummaryRecords] = useState([]);
  const [extraDetailsInformation, setExtraDetailsInformation] = useState([]);

  const [showOQEs, setCheck] = useState({
    state: false
  });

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

    // console.log("Logged in user data.  Could be useful for report?");
    // console.log(userInfo);

    // console.log("ERS Info, Weld Procedures and ERS Comments only below.");
    // console.log(ersInfo);
    // console.log(ersWeldProcedures);
    // console.log(ersComments);

    // console.log("*** All CPJ Signatures including all OQEs and Filler OQES");
    // console.log(cpjSignatures);

    // console.log(
    //   "*** The Rest of CPJ important stuff like routing summary and CPJ Comments.  Don't use signatures data here since there are no attached OQE values!"
    // );
    // console.log(cpjGatherAllData);

    // console.log("Generate and open up Report Call");

    joint.getAllSignatures_SV(defaultSequence, setCPJSignaturesBySeq);
    joint.getRoutingsSummaryBySeq_SV(defaultSequence, setRoutingSummaryRecords);
    joint.getExtraDetailsInfo_SV_DXCS(
      defaultSequence,
      setExtraDetailsInformation
    );
  };

  const handleClose = () => {
    setOpen(false);
  };

  const sequenceDown = () => {
    const newSequenceDisplay = xrefSequenceDisplay
      ? parseInt(xrefSequenceDisplay) - 1
      : null;

    if (newSequenceDisplay < 1) {
      notify("Already on lowest sequence number", ERROR, 2000);
    } else {
      setXREFSequenceDisplay(newSequenceDisplay);
      joint.getAllSignatures_SV(newSequenceDisplay, setCPJSignaturesBySeq);
      joint.getRoutingsSummaryBySeq_SV(
        newSequenceDisplay,
        setRoutingSummaryRecords
      );
      joint.getExtraDetailsInfo_SV_DXCS(
        newSequenceDisplay,
        setExtraDetailsInformation
      );
    }
  };

  const sequenceUp = () => {
    const newSequenceDisplay = xrefSequenceDisplay
      ? parseInt(xrefSequenceDisplay) + 1
      : null;

    if (newSequenceDisplay > defaultSequence) {
      notify("Already on highest sequence number", ERROR, 2000);
    } else {
      setXREFSequenceDisplay(newSequenceDisplay);
      joint.getAllSignatures_SV(newSequenceDisplay, setCPJSignaturesBySeq);
      joint.getRoutingsSummaryBySeq_SV(
        newSequenceDisplay,
        setRoutingSummaryRecords
      );
      joint.getExtraDetailsInfo_SV_DXCS(
        newSequenceDisplay,
        setExtraDetailsInformation
      );
    }
  };

  const handleSelectAction = state => event => {
    setCheck({ ...showOQEs, [state]: event.target.checked });

    console.log(showOQEs);
    console.log(showOQEs.state);

  };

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
          <Container maxWidth="lg">
            <Container>
              <Grid
                container
                wrap="nowrap"
                spacing={2}
                style={{
                  marginLeft: "15%",
                  marginTop: "10px",
                  color: "#273c75"
                }}
              >
                <IconButton component="span" onClick={sequenceDown}>
                  <Tooltip title="Previous Sequence" placement="left">
                    <NavigateBeforeIcon />
                  </Tooltip>
                </IconButton>
                <Typography variant="h6">
                  {allJSONData.xref} Sequence {xrefSequenceDisplay} of{" "}
                  {defaultSequence}
                </Typography>
                <IconButton component="span" onClick={sequenceUp}>
                  <Tooltip title="Next Sequence" placement="right">
                    <NavigateNextIcon />
                  </Tooltip>
                </IconButton>
                <FormControlLabel
                  control={
                    <Switch
                      checked={showOQEs.state}
                      onChange={handleSelectAction("state")}
                      color="primary"
                      value="state"
                    />
                  }
                  label="Show OQEs"
                />
              </Grid>
            </Container>
          </Container>

          <XREFSequenceCard
            xrefSequenceDisplay={xrefSequenceDisplay}
            allJSONData={allJSONData}
            cpjSignaturesBySeq={cpjSignaturesBySeq}
            cpjRoutingsSummaryBySeq={cpjRoutingsSummaryBySeq}
            extraDetailsInformation={extraDetailsInformation}
            showOQEs={showOQEs}
          />
        </Paper>
      </Dialog>
    </div>
  );
}
