import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogTitle from "@material-ui/core/DialogTitle";
import React, { useState } from "react";

export default function CustomAlert(props) {
  const { alertStatus, alertMessage } = props;

  const [open, setOpen] = useState(true);

  const bgColor = alertStatus === "ERROR" ? "#fab1a0" : "#2ecc71";

  const message = alertMessage ? alertMessage.toString() : "";

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        style={{ backgroundColor: bgColor }}
      >
        <DialogTitle id="alert-dialog-title">{message}</DialogTitle>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Dismiss
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
