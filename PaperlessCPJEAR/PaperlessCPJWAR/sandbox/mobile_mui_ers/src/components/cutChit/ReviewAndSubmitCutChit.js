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
import CutChitSignService from "./CutChitSignService";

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

const ReviewAndSubmitCutChit = ({
  xref,
  xrefSequence,
  routings,
  kickedRecords,
  prevRecords,
  openRecords,
  handleClose,
  userInfo,
  handleSubmit
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [previewOn, setPreviewOn] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [process, setProcess] = useState("");
  const [deficiency, setDeficiency] = useState("");
  const [changeReason, setChangeReason] = useState("");

  // const initHardCodeOpenTest = () => {
  //   const ccRoutingsArray = [];
  //   console.log("ERS ERS ERS:=")
  
  //   routings? (routings.map((ersRouting) => {
  //     console.log("ERS ERS ERS:=" + ersRouting)
  //   })): null ;
  
   
  //     const record = {
  //       operation: "Joint Finish - P2",
  //       status: "OPEN"
  //     };
  
  //     ccRoutingsArray.push(record);
  
  
  //   return ccRoutingsArray;
  // };

  const handleClickOpen = () => {
    setPreviewOn(true);

    //Below element ids MUST match up with dropdown selection IDs in order to get user values.
    setProcess(document.getElementById("CC_PROCESS_DD").value);
    setDeficiency(document.getElementById("CC_DEFICIENCY_DD").value);
    setChangeReason(document.getElementById("CC_CHANGEREASON_DD").value);

    setOpen(true); //Only open up the dialog if there are at least one kick records or if we have kick and prev records.  Zero prevs with at least one kick is allowed.
  };

  const handleCloseReviewSubmitPage = () => {
    setPreviewOn(false);

    setOpen(false);
  };

  const showSummary = () => {


    // initHardCodeOpenTest();

    return (
      <div>
        <Typography variant="h6" style={{ paddingLeft: "10px", paddingBottom: "7px" }}>
          {xref} sequence {xrefSequence} will be deprogressed.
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

    kickedRecords.map((kickRecord, index) => {
      console.log("Kick Object " + kickRecord);
      console.log(
        "Kick: " + kickRecord[0].record.key + " Comment=" + kickRecord[0].cm
      );

      previewKickDetails.push(
        <Typography
          key={kickRecord}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {kickRecord[0].record.operation} 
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
      console.log("One Prev Record: " + prevRecord[0]);

      previewPrevDetails.push(
        <Typography
          key={prevRecord}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {prevRecord[0].record.operation}
        </Typography>
      );
    });

    return previewPrevDetails;
  };

  const showOpenDetails = () => {
    const previewDetails = [];

    const numberOfOpenRecords = openRecords.length;

    if (numberOfOpenRecords === 0) {
      return null;
    }

    previewDetails.push(
      <DialogContentText
        style={{
          paddingTop: "15px",
          paddingBottom: "0px",
          marginBottom: "0px"
        }}
      >
        {numberOfOpenRecords} routings will become Open.
      </DialogContentText>
    );

    openRecords.map((openRecord, index) => {

      previewDetails.push(
        <Typography
          key={openRecord}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {openRecord[0].record.operation}
        </Typography>
      );
    });

    return previewDetails;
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

    const cutChit = new CutChitSignService(
      xref,
      xrefSequence,
      routings,
      userInfo,
      deficiency,
      process,
      changeReason,
      kickedRecords,
      prevRecords,
      openRecords,
      handleClose,
      handleSubmit,
      setLoadingAction
    );

    // cutChit.executeERSCutChit();
    cutChit.executeCPJCutChit();

    setLoadingAction(false);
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
            {previewOn ? showSummary() : null}
            {previewOn ? showOpenDetails() : null}
            {previewOn ? showPrevDetails() : null}
            {previewOn ? showKickRecords() : null}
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
              onClick={executeKickAndPrevSigns}
              color="primary"
              // classes={{ root: classes.buttonColor }}
            >
              Execute
              {/* Execute Kick/Prev Signs */}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};

export default ReviewAndSubmitCutChit;
