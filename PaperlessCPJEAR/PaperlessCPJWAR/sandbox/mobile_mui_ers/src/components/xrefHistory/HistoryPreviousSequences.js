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
import SequenceViewerManager from "./SequenceViewerManager";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Switch from "@material-ui/core/Switch";
import { JFP1, JFP2, P1, P2, POLY } from "../../Constants";
import {allLEADTypes} from "../../components/helpers/processTypeCheck";
import XREFSeqViewerServices from "./XREFSeqViewerServices";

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
  const xrefServices = new XREFSeqViewerServices(allJSONData.xref);
  const processType = allJSONData.processType;

  const [open, setOpen] = useState(false);
  const [defaultSequence, setDefaultSequence] = useState(
    allJSONData.sequence ? parseInt(allJSONData.sequence) : "Unknown Sequence"
  );
  const [xrefSequenceDisplay, setXREFSequenceDisplay] = useState(
    allJSONData.sequence ? allJSONData.sequence : "Unknown Sequence"
  );

  const [signaturesBySeq, setSignaturesBySeq] = useState([]);
  const [routingsSummaryBySeq, setRoutingSummaryRecords] = useState([]);
  const [extraDetailsInformation, setExtraDetailsInformation] = useState([]);
  const [bayDesignDataBySeq, setBayDesignDataBySeq] = useState([]);
  const [stopLightStatusBySeq, setStopLightStatus] = useState([]);
  const [thicknessSummaryDataBySeq, setThicknessSummaryDataBySeq] = useState([]);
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

    xrefServices.getAllSignatures_SV(defaultSequence, setSignaturesBySeq);
    xrefServices.getRoutingsSummaryBySeq_SV(defaultSequence, setRoutingSummaryRecords);
    xrefServices.getExtraDetailsInfo_SV_DXCS(defaultSequence, setExtraDetailsInformation);
    processType === POLY && xrefServices.getBayDesignDataBySeq_SV_DXCS(defaultSequence, setBayDesignDataBySeq, POLY);
    allLEADTypes(processType) && xrefServices.getBayDesignDataBySeq_SV_DXCS(defaultSequence, setBayDesignDataBySeq, "LEAD");
    processType === POLY && xrefServices.getStopLightStatusBySequence(defaultSequence, setStopLightStatus);
    processType === POLY && xrefServices.getThicknessSummaryBySequence(defaultSequence, setThicknessSummaryDataBySeq);
    processType === P1 && xrefServices.getWeldProceduresBySeq_SV_DXCS(defaultSequence, setWeldProcedures);
    processType === P2 && xrefServices.getWeldProceduresBySeq_SV_DXCS(defaultSequence, setWeldProcedures);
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
      xrefServices.getAllSignatures_SV(newSequenceDisplay, setSignaturesBySeq);
      xrefServices.getRoutingsSummaryBySeq_SV(newSequenceDisplay, setRoutingSummaryRecords);
      xrefServices.getExtraDetailsInfo_SV_DXCS(newSequenceDisplay, setExtraDetailsInformation);
      processType === POLY && xrefServices.getBayDesignDataBySeq_SV_DXCS(newSequenceDisplay, setBayDesignDataBySeq, POLY);
      allLEADTypes(processType) && xrefServices.getBayDesignDataBySeq_SV_DXCS(defaultSequence, setBayDesignDataBySeq, "LEAD");
      processType === POLY && xrefServices.getStopLightStatusBySequence(newSequenceDisplay, setStopLightStatus);
      processType === POLY && xrefServices.getThicknessSummaryBySequence(newSequenceDisplay, setThicknessSummaryDataBySeq);
      processType === P1 && xrefServices.getWeldProceduresBySeq_SV_DXCS(newSequenceDisplay, setWeldProcedures);
      processType === P2 && xrefServices.getWeldProceduresBySeq_SV_DXCS(newSequenceDisplay, setWeldProcedures);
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
      xrefServices.getAllSignatures_SV(newSequenceDisplay, setSignaturesBySeq);
      xrefServices.getRoutingsSummaryBySeq_SV(newSequenceDisplay, setRoutingSummaryRecords);
      xrefServices.getExtraDetailsInfo_SV_DXCS(newSequenceDisplay, setExtraDetailsInformation);
      processType === POLY && xrefServices.getBayDesignDataBySeq_SV_DXCS(newSequenceDisplay, setBayDesignDataBySeq, POLY);
      allLEADTypes(processType) && xrefServices.getBayDesignDataBySeq_SV_DXCS(defaultSequence, setBayDesignDataBySeq, "LEAD");
      processType === POLY && xrefServices.getStopLightStatusBySequence(newSequenceDisplay, setStopLightStatus);
      processType === POLY && xrefServices.getThicknessSummaryBySequence(newSequenceDisplay, setThicknessSummaryDataBySeq);
      processType === P1 && xrefServices.getWeldProceduresBySeq_SV_DXCS(newSequenceDisplay, setWeldProcedures);
      processType === P2 && xrefServices.getWeldProceduresBySeq_SV_DXCS(newSequenceDisplay, setWeldProcedures);
    }
  };

  const handleSelectAction = state => event => {
    setCheck({ ...showOQEs, [state]: event.target.checked });

    console.log(showOQEs);
    console.log(showOQEs.state);

  };

  if (
    (allJSONData.nextJob ? allJSONData.nextJob.trim() : allJSONData.nextJob) === JFP2
  ) {
    return null; // If current CPJ routing is initial or final completed then don't allow user to see Sign FAB.  If
  }

  return (
    <div className={classes.spacing}>
      {/* <Tooltip title={<h6 style={{ fontSize: '1rem' }}>View Previous Sequences</h6>} placement="left" arrow> */}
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

          <SequenceViewerManager
            xrefSequenceDisplay={xrefSequenceDisplay}
            allJSONData={allJSONData}
            signaturesBySeq={signaturesBySeq}
            routingsSummaryBySeq={routingsSummaryBySeq}
            extraDetailsInformation={extraDetailsInformation}
            bayDesignDataBySeq={bayDesignDataBySeq}
            thicknessSummaryDataBySeq={thicknessSummaryDataBySeq}
            stopLightStatusBySeq={stopLightStatusBySeq}
            weldProcedures={weldProcedures}
            showOQEs={showOQEs}
          />
        </Paper>
      </Dialog>
    </div>
  );
}
