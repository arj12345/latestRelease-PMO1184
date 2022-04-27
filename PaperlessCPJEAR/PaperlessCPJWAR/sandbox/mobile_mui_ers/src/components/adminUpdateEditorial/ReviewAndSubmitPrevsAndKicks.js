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

const ReviewAndSubmitPrevsAndKicks = ({
  xref,
  xrefSequence,
  currentRouting,
  kickedRecords,
  prevRecords,
  handleClose,
  userInfo,
  handleSubmit,
  jointNumber,
  hull,
  dxcNextJob,
  dxcCPJStatus,
  processType,
  stopLightStatus,
  overallData,
  bayDesignReqs
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [previewOn, setPreviewOn] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [process, setProcess] = useState("");
  const [deficiency, setDeficiency] = useState("");
  const [changeReason, setChangeReason] = useState("");

  const handleClickOpen = () => {
    setPreviewOn(true);

    if (kickedRecords.length === 0 && prevRecords.length === 0) {
      notify("No Records selected to be Prev'd or Kicked.", WARNING);
    }
    // else if (kickedRecords.length === 0) {
    //   notify("To proceeed, at least one record needs to be kicked.", WARNING);
    // }
    else {
      setProcess(document.getElementById("AUE_PROCESS_DD").value.toUpperCase());
      setDeficiency(document.getElementById("AUE_DEFICIENCY_DD").value.toUpperCase());
      setChangeReason(document.getElementById("AUE_CHANGEREASON_DD").value.toUpperCase());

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
      // console.log("Kick Object " + kickRecord);
      // console.log(
      //   "Kick: " + kickRecord[0].record.key + " Comment=" + kickRecord[0].cm
      // );

      previewKickDetails.push(
        <Typography
          key={kickRecord}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {/* {kickRecord[0].cm} - ({kickRecord[0].record.key}){" "} */}
          {kickRecord[0].record.routingTypeRaw} signed on{" "}
          {kickRecord[0].record.dateTime} by {kickRecord[0].record.username} (
          {kickRecord[0].record.badge}) - {kickRecord[0].cm}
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
          {prevRecord[0].record.routingTypeRaw} signed on{" "}
          {prevRecord[0].record.dateTime} by {prevRecord[0].record.username} (
          {prevRecord[0].record.badge}) - {prevRecord[0].cm}
        </Typography>
      );
    });

    return previewPrevDetails;
  };

  //Web Service call code goes here to execute kick and prev signs
  const executeKickAndPrevSigns = () => {
    setLoadingAction(true);

    console.log(
      `Number of kick records ${kickedRecords.length}.  Number of Prev records ${prevRecords.length}`
    );

    //Console Log to Validate that the prev and kick list will have oqes and data needed by the service.  Change Number and new table fields will have to be added to getSignatures or new Admin Update
    // get service before we have the data available here.
    kickedRecords.map((kickRecord, index) => {
      console.log(
        `KICK: ${kickRecord[0].record.signatureID} , ${kickRecord[0].record.xrefId} , ${kickRecord[0].record.xrefSeq}, ${kickRecord[0].record.routingTypeRaw}, ${kickRecord[0].record.dateTime} ${kickRecord[0].record.oqes}`
      );
      console.log(
        `Kick Records OQE Length ${kickRecord[0].record.oqes.length}`
      );
    });

    //Show Prev Records
    prevRecords.map((prevRecord, index) => {
      console.log(
        `PREV: ${prevRecord[0].record.signatureID} , ${prevRecord[0].record.xrefId} ,  ${prevRecord[0].record.xrefSeq},  ${prevRecord[0].record.routingTypeRaw}, ${prevRecord[0].record.dateTime} ${prevRecord[0].record.oqes}`
      );
    });

    const prevAndKickedRecords = new AdminUpdateSignAllJoints(
      xref,
      xrefSequence,
      userInfo,
      kickedRecords,
      prevRecords,
      handleClose,
      handleSubmit,
      setLoadingAction,
      process,
      deficiency,
      changeReason,
      jointNumber,
      hull,
      dxcNextJob,
      dxcCPJStatus,
      processType,
      stopLightStatus,
      overallData,
      bayDesignReqs
    );

    prevAndKickedRecords.executeSign();

  };

  const showExecuteButton = () => {
    let disableExecuteButton = false;

    if (
      process.length === 0 ||
      deficiency.length === 0 ||
      changeReason.length === 0
    ) {
      disableExecuteButton = true;
    } else {
      disableExecuteButton = false;
    }

    return (
      <>
        <Button
          onClick={executeKickAndPrevSigns}
          disabled={disableExecuteButton}
          color="primary"
        >
          Execute
        </Button>
      </>
    );
  };

  const showMissingInputErrorMessage = () => {
    return (
      <>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {process.length === 0 ? "*Process field cannot be empty." : null}
        </Typography>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {deficiency.length === 0 ? "*Deficiency field cannot be empty" : null}
        </Typography>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {changeReason.length === 0
            ? "*Change Reason field cannot be empty"
            : null}
        </Typography>
      </>
    );
  };

  const showSummary = () => {

    if (
      process.length === 0 ||
      deficiency.length === 0 ||
      changeReason.length === 0
    ) {
      return showMissingInputErrorMessage();
    } else {
      return showDetails();
    }
  };

  const showDetails = () => {
    return (
      <div>
        <Typography
          variant="h6"
          style={{ paddingLeft: "10px", paddingBottom: "7px" }}
        >
          {xref} sequence {xrefSequence} 
        </Typography>
        <Typography variant="body2" style={{ paddingLeft: "10px" }}>
          Process: {process}
        </Typography>
        <Typography variant="body2" style={{ paddingLeft: "10px" }}>
          Deficiency: {deficiency}
        </Typography>
        <Typography variant="body2" style={{ paddingLeft: "10px" }}>
          Change Reason: {changeReason}
        </Typography>
      </div>
    );
  };

  return (
    <>
      <CustomButton text="Review and Submit" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          disableBackdropClick
          disableEscapeKeyDown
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
              {previewOn ? showSummary() : null}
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
              {showExecuteButton()}
            </DialogActions>
          </Dialog>
        )}
    </>
  );
};

export default ReviewAndSubmitPrevsAndKicks;
