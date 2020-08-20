import { CircularProgress } from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React, { useState } from "react";
import CustomButton from "../customShared/CustomButton";
import notify, { ERROR, WARNING } from "../alerts/notifier";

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

const ReviewAndSubmitPrevsAndKicks = ({ kickedRecords, prevRecords }) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);

  const [loadingAction, setLoadingAction] = useState(false);

  const handleClickOpen = () => {
    if (kickedRecords.length === 0 && prevRecords.length === 0) {
      // alert("No Records to prev or kick!")
      notify("No Records selected to be Prev'd or Kicked.", WARNING);
    } else {
      setOpen(true); //Only open up the dialog if there are prev or kick records.
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const showKickRecords = () => {
    const previewKickDetails = [];

    const numberOfKickedRecords = kickedRecords.length;

    if (numberOfKickedRecords === 0) {
      return null;
    }

    previewKickDetails.push(
      <DialogContentText
        style={{
          paddingTop: "15px",
          paddingBottom: "0px",
          marginBottom: "0px"
        }}
      >
        {numberOfKickedRecords} records will be Kicked.
      </DialogContentText>
    );

    kickedRecords.map((kickRecord, index) => {
      previewKickDetails.push(
        <Typography variant="body2" style={{ paddingLeft: "20px" }}>
          {index + 1}. {kickRecord.routingType} signed on {kickRecord.dateTime}{" "}
          by {kickRecord.username} ({kickRecord.badge})
        </Typography>
      );
    });

    return previewKickDetails;
  };

  const showPrevDetails = () => {
    const previewPrevDetails = [];

    const numberOfPrevRecords = prevRecords.length;

    if (numberOfPrevRecords === 0) {
      return null;
    }

    previewPrevDetails.push(
      <DialogContentText
        style={{
          paddingTop: "15px",
          paddingBottom: "0px",
          marginBottom: "0px"
        }}
      >
        {numberOfPrevRecords} records will be Prev'd.
      </DialogContentText>
    );

    prevRecords.map((prevRecord, index) => {
      previewPrevDetails.push(
        <Typography variant="body2" style={{ paddingLeft: "20px" }}>
          {index + 1}. {prevRecord.routingType} signed on {prevRecord.dateTime}{" "}
          by {prevRecord.username} ({prevRecord.badge})
        </Typography>
      );
    });

    return previewPrevDetails;
  };

  //Web Service call code goes here to execute kick and prev signs
  const executeKickAndPrevSigns = () => {
    setLoadingAction(true);

    // key: index,
    // username: signature.signature.username,
    // routingType: signature.signature.routingType,
    // dateTime: formattedDate,
    // badge: signature.signature.badge,
    // signType: signature.signature.signType,
    // details: oqesList,
    // oqes: signature.oqes,
    // fillers: signature.fillers,
    // signatureID: signature.signature.id,
    // xrefId: signature.signature.xrefId,
    // xrefSeq: signature.signature.xrefSeq

    //Console Log to Validate that the prev and kick list will have oqes and data needed by the service.  Change Number and new table fields will have to be added to getSignatures or new Admin Update
    // get service before we have the data available here.
    console.log(
      kickedRecords.map((kickRecord, index) => {
        console.log(
          ` ${kickRecord.signatureID} , ${kickRecord.xrefId} , ${kickRecord.xrefSeq}, ${kickRecord.routingType}, ${kickRecord.dateTime} ${kickRecord.oqes}`
        );
      })
    );

    //Show Prev Records
    console.log(
      prevRecords.map((prevRecord, index) => {
        console.log(
          ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
        );
      })
    );

    //WEB SERVICE CODE WILL GO HERE
    alert(`Insert Web Service Code to create prev and kick records.`);

    setLoadingAction(false);
  };

  return (
    <>
      <CustomButton text="Review and Submit" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            ... Executing Prev and Kick Signs for Admin Update
          </DialogTitle>
          <DialogContent>
            <CircularProgress color="primary" />
          </DialogContent>
        </Dialog>
      ) : (
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogContent>
            {showKickRecords()}
            {showPrevDetails()}
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleClose}
              classes={{ root: classes.buttonColor }}
            >
              Cancel
            </Button>
            <Button
              onClick={executeKickAndPrevSigns}
              classes={{ root: classes.buttonColor }}
            >
              Execute Signs
              {/* Execute Kick/Prev Signs */}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};

export default ReviewAndSubmitPrevsAndKicks;
