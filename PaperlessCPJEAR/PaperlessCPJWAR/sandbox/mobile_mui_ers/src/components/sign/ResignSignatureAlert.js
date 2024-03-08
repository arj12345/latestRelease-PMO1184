import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogTitle from "@material-ui/core/DialogTitle";
import React from "react";

export default function ResignSignatureAlert({
  pendingSign,
  openCloseSignDrawer
}) {
  // console.log("Corrective Signer="+ pendingSign[0].signature.correctiveSignerId)
  // console.log("Corrective Signer Badge="+ pendingSign[0].signature.correctiveSignerBadge)
  // console.log("Admin Sign Type="+ pendingSign[0].signature.adminSignType)
  // console.log("Current SS User/badge " + userInfo.userid + "/" + userInfo.badge);

  const errorMessage = pendingSign
    ? `${pendingSign.signature.adminSignType} corrective sign for ${pendingSign.signature.routingType} routing can only be re-signed 
        by ${pendingSign.signature.correctiveSignerId} (${pendingSign.signature.correctiveSignerBadge}) or approved managers.`
    : "Error authenticating SS.  You cannot sign at this time.";

  const [open, setOpen] = React.useState(true); //Open the Dialog when it is called.

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    openCloseSignDrawer();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle style={{ color: "red" }} id="alert-dialog-title">
          {errorMessage}
        </DialogTitle>
        {/* <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {errorMessage}
          </DialogContentText>
        </DialogContent> */}
        <DialogActions>
          <Button onClick={handleClose} style={{ color: '#3498db' }} autoFocus>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
