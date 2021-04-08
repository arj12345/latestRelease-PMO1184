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
import CustomButton from "../customShared/CustomButton";
import { EBDT_BASE } from "../../Constants";
import axios from "axios";

const USER_XREF_ENTRY_KEY = "UXEK_FINALSIGN";
const USER_SEQ_ENTRY_KEY = "UXEK_SEQ";

const credBasic =  `{
  auth: {
    username: "EQACPJSign",
    password: "LDAP?test1"
  }
}`

const getWeldProceduresBySequence = async (xref, sequence) => {

  // const response = await axios.get(`${EBDT_BASE}/rest/ersso/weldprocedure/${xref}?seq=${sequence}`, {
  //   auth: {
  //     username: SingleSignOnUser,
  //     password: SingleSignOnPWD
  //   }
  // })
  const response = await axios.get(`${EBDT_BASE}/rest/ersso/weldprocedure/${xref}?seq=${sequence}`, credBasic)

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

const GetWeldProcsBySequence = () => {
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

    getWeldProceduresBySequence(xrefInput, sequenceInput).then((response) => {
      debugger
      if (response.request.statusText === "OK") {
        debugger

        notify(JSON.stringify(response.data));
      }
    }).catch((error) => {
      debugger
      notify(error.toString(), ERROR);
    })
  };

  return (
    <>
      <CustomButton text="Test Get Weld Procedures By Sequence" onClick={handleClickOpen} />

      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          Test Get Weld Procedures By Sequence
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
                <CustomButton text="Get Weld Procedures By Sequence" onClick={handleClick} />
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

export default GetWeldProcsBySequence;
