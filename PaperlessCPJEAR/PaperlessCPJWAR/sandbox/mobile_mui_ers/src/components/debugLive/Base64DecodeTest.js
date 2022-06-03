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
import notify from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";


const BASE64_KEY = "BASE64_KEY";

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

const Base64DecodeTest = () => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const decodeBase64 = () => {

    const base64String = document.getElementById(BASE64_KEY).value;

    const decodedString = window.atob(base64String);

    notify(decodedString);

  };

  return (
    <>
      <CustomButtonDebugLive text="Base64 Decoding" onClick={handleClickOpen} />

      <Dialog
        maxWidth="xl"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          Base64 Decoding
          </DialogTitle>
        <DialogContent>
          <Container
            maxWidth="lg"
            style={{
              paddingTop: "10px",
              paddingBottom: "10px",
              marginTop: "5px",
              borderStyle: "solid"
            }}
          >
            <Grid container direction="column">

              <TextField
                autoFocus
                multiline
                rows={7}
                fullwidth
                variant="outlined"
                margin="dense"
                id={BASE64_KEY}
                label="Base 64 String"
              />
              <Grid item>
                <CustomButtonDebugLive text="DECODE" onClick={decodeBase64} />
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

export default Base64DecodeTest;
