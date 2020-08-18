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

    if(kickedRecords.length === 0 && prevRecords.length === 0){
      alert("No Records to prev or kick!")
    }else{
      setOpen(true);  //Only open up the dialog if there are prev or kick records.
    }

  };

  const handleClose = () => {
    setOpen(false);
  };

  const showKickAndPrevRecords = () => {
    console.log(` ${kickedRecords.length} Kick Records`);
    kickedRecords.map((kickRecord, index) => {
      console.log(` ${kickRecord.key} , ${kickRecord.routingType}`);
    });

    console.log("----------------------------------------------");
    console.log(` ${prevRecords.length} Prev Records`);
    prevRecords.map((prevRecord, index) => {
      console.log(` ${prevRecord.key} , ${prevRecord.routingType}`);
    });
  };

  const showKickRecords = () => {
    const previewKickDetails = [];

    const numberOfKickedRecords = kickedRecords.length;

    if (numberOfKickedRecords === 0) {
      return null;
    }

    previewKickDetails.push(
      <DialogContentText style={{ paddingTop: "15px", paddingBottom: "0px", marginBottom: "0px" }}>
        {numberOfKickedRecords} records will be kicked.
      </DialogContentText>
    );

    // username: signature.signature.username,
    // routingType: signature.signature.routingType,
    // dateTime: formattedDate,
    // badge: signature.signature.badge,
    // signType: signature.signature.signType,

    kickedRecords.map((kickRecord, index) => {
      console.log(` ${kickRecord.key} , ${kickRecord.routingType}`);
      previewKickDetails.push(
        <Typography variant="body2">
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
      <DialogContentText style={{ paddingTop: "15px", paddingBottom: "0px", marginBottom: "0px"}}>
        {numberOfPrevRecords} records will be Prev'd.
      </DialogContentText>
    );

    // console.log(` ${kickedRecords.length} Kick Records`);

    prevRecords.map((prevRecord, index) => {
      console.log(` ${prevRecord.key} , ${prevRecord.routingType}`);
      previewPrevDetails.push(
        <Typography variant="body2">
          {index + 1}. {prevRecord.routingType} signed on {prevRecord.dateTime}{" "}
          by {prevRecord.username} | {prevRecord.badge}
        </Typography>
      );
    });

    return previewPrevDetails;
  };

  //Web Service call code goes here to execute kick and prev signs
  const executeKickAndPrevSigns = () => {
    setLoadingAction(true);

    //WEB SERVICE CODE WILL GO HERE
    alert("Web Service Code to create prev and kick records");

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
