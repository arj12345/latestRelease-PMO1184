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
import AdminUpdateSignAllJoints from "./AdminUpdateSignAllJoints";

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

// kickedRecords={kickedRecords}
// prevRecords={prevRecords}
// handleClose={handleClose}
// userInfo={userInfo}
// handleSubmit={handleSubmit}

const ReviewAndSubmitPrevsAndKicks = ({
  xref,
  getKickRecords,
  getPrevRecords,
  // kickedRecords,
  // prevRecords,
  handleClose,
  userInfo,
  handleSubmit,
  disabled
}) => {
  const classes = useStyles();

  console.log("Disabled Button State="+disabled)

  const disablebutton = disabled ? "disabled" : null;

  const [open, setOpen] = useState(false);
  const [previewOn, setPreviewOn] = useState(false);
  const [missingReqComments, setMissingReqComments] = useState(false);
  const [kickedRecords, setKick] = useState(null);
  const [prevRecords, setPrev] = useState(getPrevRecords());
  
  const [loadingAction, setLoadingAction] = useState(false);

  const handleClickOpen = () => {

    setPreviewOn(true);

    // const kr = getKickRecords();

    setKick(getKickRecords())

    // console.log("KR="+kr)

    console.log("Kick Records Length=" + kickedRecords.length);
    if (kickedRecords.length === 0 && prevRecords.length === 0) {
      // alert("No Records to prev or kick!")
      notify("No Records selected to be Prev'd or Kicked.", WARNING);
    } else if (kickedRecords.length === 0) {
      notify("To proceeed, at least one record needs to be kicked.", WARNING);
    } else {
      setOpen(true); //Only open up the dialog if there are at least one kick records or if we have kick and prev records.  Zero prevs with at least one kick is allowed.
    }
  };

  const handleCloseReviewSubmitPage = () => {
    setPreviewOn(false);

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
        {numberOfKickedRecords} routings will be Kicked.
      </DialogContentText>
    );

    // kickedRecords.sort();
    kickedRecords.sort((a, b) => {
      return a[0].record.key - b[0].record.key;
    });

    kickedRecords.map((kickRecord, index) => {
      console.log("Kick Object " + kickRecord);
      console.log(
        "Kick: " + kickRecord[0].record.key + " Comment=" + kickRecord[0].cm
      );

      let errorMessage = "";

      if (kickRecord[0].cm.trim() === "") {
        // setMissingReqComments(true);
        errorMessage = "Prev/Kick Record requires a comment.";
      }

      previewKickDetails.push(
        <Typography variant="body2" style={{ paddingLeft: "20px" }}>
          {errorMessage} {kickRecord[0].cm}.({kickRecord[0].record.key}){" "}
          {kickRecord[0].record.routingTypeRaw} signed on{" "}
          {kickRecord[0].record.dateTime} by {kickRecord[0].record.username} (
          {kickRecord[0].record.badge})
        </Typography>
      );
    });

    return previewKickDetails;
  };

  // const checkForEmptyComments = () => {
  //   const previewKickDetails = [];

  //   const numberOfKickedRecords = kickedRecords.length;

  //   if (numberOfKickedRecords === 0) {
  //     return null;
  //   }

  //   kickedRecords.map((kickRecord, index) => {
  //     console.log("Kick Object " + kickRecord);
  //     console.log(
  //       "Kick: " + kickRecord[0].record.key + " Comment=" + kickRecord[0].cm
  //     );

  //     let errorMessage = "";

  //     if (kickRecord[0].cm.trim() === "") {
  //       // setMissingReqComments(true);
  //       errorMessage = "Prev/Kick Record requires a comment.";
  //       return true;
  //     }
  //   });

  //   return false;
  // };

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
        {numberOfPrevRecords} routings will be Prev'd.
      </DialogContentText>
    );

    prevRecords.map((prevRecord, index) => {
      previewPrevDetails.push(
        <Typography
          key={prevRecord}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {index + 1}. {prevRecord.routingTypeRaw} signed on{" "}
          {prevRecord.dateTime} by {prevRecord.username} ({prevRecord.badge})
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
          ` ${kickRecord.signatureID} , ${kickRecord.xrefId} , ${kickRecord.xrefSeq}, ${kickRecord.routingTypeRaw}, ${kickRecord.dateTime} ${kickRecord.oqes}`
        );
        console.log(`Kick Records OQE Length ${kickRecord.oqes.length}`);
      })
    );

    //Show Prev Records
    console.log(
      prevRecords.map((prevRecord, index) => {
        console.log(
          ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingTypeRaw}, ${prevRecord.dateTime} ${prevRecord.oqes}`
        );
      })
    );

    //WEB SERVICE CODE WILL GO HERE
    // alert(`Insert Web Service Code to create prev and kick records.`);

    const prevAndKickedRecords = new AdminUpdateSignAllJoints(
      xref,
      userInfo,
      kickedRecords,
      prevRecords,
      handleClose,
      handleSubmit,
      setLoadingAction
    );

    prevAndKickedRecords.executeSign();

    // setLoadingAction(false);
  };

  return (
    <>
      <CustomButton text="Review and Submit" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          open={open}
          onClose={handleCloseReviewSubmitPage}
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
          onClose={handleCloseReviewSubmitPage}
          aria-labelledby="form-dialog-title"
        >
          <DialogContent>
            {previewOn ? showKickRecords() : null}
            {previewOn ? showPrevDetails() : null}
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleCloseReviewSubmitPage}
              color="primary"
              // classes={{ root: classes.buttonColor }}
            >
              Cancel
            </Button>

            <Button
              disabled={disablebutton}
              onClick={executeKickAndPrevSigns}
              color="primary"
              // classes={{ root: classes.buttonColor }}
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
