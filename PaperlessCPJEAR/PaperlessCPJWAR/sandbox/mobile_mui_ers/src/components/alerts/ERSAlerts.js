import Snackbar from "@material-ui/core/Snackbar";
import { makeStyles } from "@material-ui/core/styles";
import MuiAlert from "@material-ui/lab/Alert";
import React, { useState } from "react";
import { INFORMATION } from "./notifier";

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

const ERSAlerts = () => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  //Default State wil be Information
  const [severityState, setSeverity] = React.useState(INFORMATION); 

  const openSnackbar = ({ message, severity }) => {
    setMessage(message);

    if (severity) {
      setSeverity(severity);  //Set Severity level if given one
    } else {
      setSeverity(INFORMATION);  //Default
    }
    setOpen(true);
  };

  showMessageFunction = openSnackbar;

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  return (
    <div className={classes.root}>
      <Snackbar open={open} autoHideDuration={7000} onClose={handleClose}>
        <Alert onClose={handleClose} severity={severityState}>
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export function showMessage({ message, severity }) {
  showMessageFunction({ message, severity });
}

export default ERSAlerts;
