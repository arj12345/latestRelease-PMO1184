import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import Grid from "@material-ui/core/Grid";
import IconButton from "@material-ui/core/IconButton";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import Close from "@material-ui/icons/Close";
import StarBorderIcon from '@material-ui/icons/StarBorder';
import NavigateBeforeIcon from "@material-ui/icons/NavigateBefore";
import NavigateNextIcon from "@material-ui/icons/NavigateNext";
import React, { useState } from "react";
import notify, { ERROR } from "../../components/alerts/notifier";
import CPJJoint from "../customShared/CPJJoint";
import XREFSequenceCardLight from "./XREFSequenceCardLight";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    overflow: "hidden",
    padding: theme.spacing(0, 0)
  },
  fab: {
    color: "white",
    backgroundColor: "#33d9b2",
    "&:hover": {
      backgroundColor: "#218c74"
    }
  }
}));

export default function HistoryPreviousSequencesLight({ allJSONData }) {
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
  const [weldProcedures, setWeldProcedures] = useState([]);  //Weld Procedures By Sequence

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
    setOpen(true);

    joint.getAllSignatures_SV(defaultSequence, setCPJSignaturesBySeq);
    joint.getRoutingsSummaryBySeq_SV(defaultSequence, setRoutingSummaryRecords);
    joint.getExtraDetailsInfo_SV_DXCS(
      defaultSequence,
      setExtraDetailsInformation
    );
    joint.getWeldProceduresBySeq_SV_DXCS(
      defaultSequence,
      setWeldProcedures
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
      notify("Lowest sequence number reached.", ERROR, 2000);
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
      joint.getWeldProceduresBySeq_SV_DXCS(
        newSequenceDisplay,
        setWeldProcedures
      );
    }
  };

  const sequenceUp = () => {
    const newSequenceDisplay = xrefSequenceDisplay
      ? parseInt(xrefSequenceDisplay) + 1
      : null;

    if (newSequenceDisplay > defaultSequence) {
      notify("Highest sequence number reached.", ERROR, 2000);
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
      joint.getWeldProceduresBySeq_SV_DXCS(
        newSequenceDisplay,
        setWeldProcedures
      );
    }
  };

  return (
    <div className={classes.root}>
      <Tooltip title="Information, Comments, Weld Procedures Details" placement="left">

        <IconButton component="span" onClick={() =>
          handleClickOpen(
            allJSONData.userInfo,
            allJSONData.Info,
            allJSONData.weldProcedures,
            allJSONData.comments,
            allJSONData.cpjSignatures,
            allJSONData.ebGatherAllData
          )
        }>
          <StarBorderIcon />
        </IconButton>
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
                {/* <Typography variant="h6"> */}
                <Typography >
                  {allJSONData.xref} Sequence {xrefSequenceDisplay} of{" "}
                  {defaultSequence}
                </Typography>
                <IconButton component="span" onClick={sequenceUp}>
                  <Tooltip title="Next Sequence" placement="right">
                    <NavigateNextIcon />
                  </Tooltip>
                </IconButton>
              </Grid>
            </Container>
          </Container>

          <XREFSequenceCardLight
            xrefSequenceDisplay={xrefSequenceDisplay}
            allJSONData={allJSONData}
            cpjSignaturesBySeq={cpjSignaturesBySeq}
            cpjRoutingsSummaryBySeq={cpjRoutingsSummaryBySeq}
            extraDetailsInformation={extraDetailsInformation}
            weldProcedures={weldProcedures}
            showOQEs={showOQEs}
          />
        </Paper>
      </Dialog>
    </div>
  );
}
