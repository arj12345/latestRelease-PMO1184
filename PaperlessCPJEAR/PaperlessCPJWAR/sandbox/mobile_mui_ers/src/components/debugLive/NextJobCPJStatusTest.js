import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useState } from "react";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import { EBDT_BASE } from "../../Constants";
import axios from "axios";
import { convertRouting2ERS, convertRoutingNameToDesktop } from "../helpers/cpjUtils";

const USER_XREF_ENTRY_KEY = "UXEK_FINALSIGN";
const USER_SEQ_ENTRY_KEY = "UXEK_SEQ";
const CPJ_STATUS = "CPJ_STATUS";
const NEXT_JOB = "NEXT_JOB";
const PROCESS_TYPE = "PROCESS_TYPE"
// const TESTER_ID = "TESTER_ID";

const setNextJob = async (xref, sequence, cpjStatus, nextJob, processType) => {

  const bodyPayLoad = {
    xref: xref,
    seq: sequence,
    cpj_status: convertRoutingNameToDesktop(cpjStatus, processType),
    next_job: convertRoutingNameToDesktop(nextJob, processType)
  };

  const response = await axios.post(`${EBDT_BASE}/rest/cpj/routing`, bodyPayLoad)

  return response;

};

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    "&$cssFocused $notchedOutline": {
      borderColor: "#3498db !important"
    }
  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: "1px"
  },
  cssLabel: {
    "&$cssFocused": { color: "#3498db !important" }
  },
  buttonColor: {
    color: "#3498db !important"
  }
}));

const NextJobCPJStatusTest = props => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClick = () => {

    const xrefInput = document.getElementById(USER_XREF_ENTRY_KEY).value;
    const sequenceInput = document.getElementById(USER_SEQ_ENTRY_KEY).value;
    const cpjStatusInput = document.getElementById(CPJ_STATUS).value;
    const nextJobInput = document.getElementById(NEXT_JOB).value;
    const processTypeInput = document.getElementById(PROCESS_TYPE).value;


    setNextJob(xrefInput, sequenceInput, cpjStatusInput, nextJobInput, processTypeInput).then((res) => {
      notify(res.data.status.description);
    }).catch((error) => {
      notify(error.toString(), ERROR);
    })
  };

  return (
    <>
      <CustomButtonDebugLive text="Set CPJStatus, NextJob" onClick={handleClickOpen} />

      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          Test DXC Status, NextJob
          </DialogTitle>
        <DialogContent>
          <Container
            maxWidth="sm"
            style={{
              paddingTop: "10px",
              paddingBottom: "10px",
              marginTop: "5px",
              borderStyle: "solid"
            }}
          >
            <Grid container direction="column">

              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={USER_XREF_ENTRY_KEY}
                  label="XREF"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={USER_SEQ_ENTRY_KEY}
                  label="SEQUENCE"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={CPJ_STATUS}
                  label="CPJ Status"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={NEXT_JOB}
                  label="Next Job"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={PROCESS_TYPE}
                  label="Process Type"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              {/* <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={TESTER_ID}
                  label="Tester ID, e.g. eqacpjsign"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid> */}
              <Grid item>
                <CustomButtonDebugLive text="Set CPJ Status and NextJob" onClick={handleClick} />
              </Grid>
            </Grid>
          </Container>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            classes={{ root: classes.buttonColor }}
          >
            Cancel
            </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default NextJobCPJStatusTest;
