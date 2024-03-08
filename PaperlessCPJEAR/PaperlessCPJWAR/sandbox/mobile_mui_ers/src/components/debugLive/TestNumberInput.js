import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import Typography from "@material-ui/core/Typography";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useRef, useState } from "react";
import convertStringToNumber from "../helpers/ConvertStringToNumber";
import CustomButtonDebugLive from "./CustomButtonDebugLive";

const USER_ENTRY = "USER_ENTRY";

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

const TestNumberInput = () => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("");
  const [errors, setErrors] = useState("");

  const errorMessages = useRef([])

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };


  const executeTest = () => {

    const userInput = document.getElementById(USER_ENTRY).value;

    const number = convertStringToNumber(userInput)
    console.log("Number Conversion Returned Value: " + number)

    setAnswer("Number Conversion Returned Value: " + number)
    setErrors("ERRORS: " + errorMessages.current)

  };

  return (
    <>
      <CustomButtonDebugLive text="Convert Number Input" onClick={handleClickOpen} />

      <Dialog
        maxWidth="xl"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          Convert Number Input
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
                variant="outlined"
                margin="dense"
                id={USER_ENTRY}
                label="String to be Converted"
              />
              <Grid item>
                <Button onClick={executeTest} color="primary" variant="contained">EXECUTE</Button>
              </Grid>
            </Grid>
            <Paper variant="outlined">
              <Typography color="primary" variant="h6">
                {answer}
              </Typography>
              <Typography color="secondary" variant="h6">
                {errors}
              </Typography>
            </Paper>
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

export default TestNumberInput;
