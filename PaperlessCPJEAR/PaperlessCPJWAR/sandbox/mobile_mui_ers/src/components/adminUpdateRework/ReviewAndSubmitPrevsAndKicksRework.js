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
import AdminUpdateSignAllJoints from "../adminUpdate/AdminUpdateSignAllJoints";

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

const ReviewAndSubmitPrevsAndKicksRework = ({
  xref,
  kickedRecords,
  prevRecords,
  handleClose,
  userInfo,
  handleSubmit,
  comment,
  fullListOfRecords,
  previousSeq
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [previewOn, setPreviewOn] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);

  const handleClickOpen = () => {
    setPreviewOn(true);

    if (kickedRecords.length === 0 && prevRecords.length === 0) {
      notify("No Records selected to be Prev'd or Kicked.", WARNING);
    }
    else if (checkForMissingPrevs()) {
       notify("For preving, must prev every signature consecutively up until the routing to open", WARNING);
    }
    else {
      setOpen(true); //Only open up the dialog if there are at least one kick records or if we have kick and prev records.  Zero prevs with at least one kick is allowed.
    }
  };

  const handleCloseReviewSubmitPage = () => {
    setPreviewOn(false);

    setOpen(false);
  };

  const checkForMissingPrevs = () =>{
    let record; 
    let prevRecord;

    let consecutivePrevs = 0;
    let skippedRecords = 0;

    for (record in fullListOfRecords) {
        let foundPrev = false;
        for(prevRecord in prevRecords){
            if(fullListOfRecords[record].key === prevRecords[prevRecord].key){
                // If a record was skipped and you now found another prev, return missing prev is true
                if(skippedRecords>0){
                    return true;
                }

                consecutivePrevs++
                foundPrev=true;
                break;
            }
            
        }
        if(foundPrev === false){
            // CAN SKIP OVER PREVS FOR LAST SEQUENCE SIGNATURES
            if(!(record.xrefSeq === previousSeq) && consecutivePrevs>0){
                skippedRecords++;
            }
        }
    }

    // No missing prevs
    return false;

  }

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
      return a.key - b.key;
    });

    kickedRecords.map((kickRecord, index) => {
      console.log("Kick Object " + kickRecord);
      console.log(
        "Kick: " + kickRecord.key
      );

      previewKickDetails.push(
        <Typography
          key={kickRecord.key}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {/* {kickRecord[0].cm} - ({kickRecord[0].record.key}){" "}  - {kickRecord[0].cm}*/ }
          {kickRecord.routingTypeRaw} signed on{" "}
          {kickRecord.dateTime} by {kickRecord.username} (
          {kickRecord.badge})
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

        // - {prevRecord[0].cm}

    prevRecords.map((prevRecord, index) => {
      previewPrevDetails.push(
        <Typography
          key={prevRecord.key}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {prevRecord.routingTypeRaw} signed on{" "}
          {prevRecord.dateTime} by {prevRecord.username} (
          {prevRecord.badge})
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

    console.log(
      `Number of kick records ${kickedRecords.length}.  Number of Prev records ${prevRecords.length}`
    );

    //Console Log to Validate that the prev and kick list will have oqes and data needed by the service.  Change Number and new table fields will have to be added to getSignatures or new Admin Update
    // get service before we have the data available here.
    kickedRecords.map((kickRecord, index) => {
      console.log(
        `KICK: ${kickRecord.signatureID} , ${kickRecord.xrefId} , ${kickRecord.xrefSeq}, ${kickRecord.routingTypeRaw}, ${kickRecord.dateTime} ${kickRecord.oqes}`
      );
      console.log(
        `Kick Records OQE Length ${kickRecord.oqes.length}`
      );
    });

    //Show Prev Records
    prevRecords.map((prevRecord, index) => {
      console.log(
        `PREV: ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingTypeRaw}, ${prevRecord.dateTime} ${prevRecord.oqes}`
      );
    });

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

export default ReviewAndSubmitPrevsAndKicksRework;
