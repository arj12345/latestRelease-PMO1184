import Snackbar from "@material-ui/core/Snackbar";
import { makeStyles } from "@material-ui/core/styles";
import MuiAlert from "@material-ui/lab/Alert";
import React, { useState } from "react";
import { INFORMATION, SUCCESS, ERROR } from "./notifier";
import Check from "@material-ui/icons/Check";
import { Typography } from "@material-ui/core";

function Alert(props) {
  return <MuiAlert elevation={6} variant="filled" {...props} />;
}

let showMessageFunction;

const useStyles = makeStyles(theme => ({
  root: {
    width: "100%",
    "& > * + *": {
      marginTop: theme.spacing(2)
    }
  }
}));

const showCustomMessage = (message, severityState) => {
  if (severityState === SUCCESS) {
    return (
      <>
        <Typography variant="h1">Success!</Typography>
        <Check
          style={{
            fontSize: "300px",
            textAlign: "center",
            color: "white",
            padding: "40px"
          }}
        />
        {message}
      </>
    );
  } else {
    return message
  }
};

const ERSAlerts = () => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  //Default State wil be Information
  const [severityState, setSeverity] = useState(INFORMATION);
  const [timeoutState, setTimeoutState] = useState(600000); //Set the Default hide time for the alert to be 10 minutes.  60 * 1000 = 60 seconds * 10 minutes 

  const openSnackbar = ({ message, severity, timeout }) => {
    setMessage(message);

    if (timeout) {
      setTimeoutState(timeout); //Set hide time for alert if given a timeout value.
    }

    if (severity) {
      setSeverity(severity); //Set Severity level if given one
    } else {
      setSeverity(INFORMATION); //Default
    }

    setOpen(true);
  };

  showMessageFunction = openSnackbar;

  const handleClose = (event, reason) => {

    // if (reason === "clickaway") {
    //   return;
    // }

    setOpen(false);
  };

  return (
    <div className={classes.root}>
      <Snackbar
        open={open}
        autoHideDuration={timeoutState}
        onClose={handleClose}
      >
        <Alert onClose={handleClose} severity={severityState}>
          {showCustomMessage(message, severityState)}
        </Alert>
      </Snackbar>
    </div>
  );
};

export function showMessage({ message, severity, timeout }) {
  showMessageFunction({ message, severity, timeout });
}

export default ERSAlerts;
