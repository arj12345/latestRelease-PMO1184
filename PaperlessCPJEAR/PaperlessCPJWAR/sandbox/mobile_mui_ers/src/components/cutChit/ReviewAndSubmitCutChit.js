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
  currentRouting,
  signatures,
  routings,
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

  const [cutChitRouting, setCutChitRouting] = useState("REFIT");

  const numberOfPrevRecords = prevRecords.length;

  const isRoutingOpen = routingType => {
    let routingIsPrevd = false;

    prevRecords.map((prevRecord, index) => {
      const prevRoutingType = prevRecord[0].record.routingTypeRaw;

      if (prevRoutingType === routingType) {
        routingIsPrevd = true;
        console.log("PREV match found");
      }
    });

    if (routingIsPrevd) {
      console.log("Returning FALSE");
      return false;
    } else {
      console.log("Returning TRUE");
      return true; //If all the selected PREVs have been checked and no match was found then this is a OPEN routing.
    }
  };

  const getFirstOpenRouting = () => {
    //If the user decided to not PREV any of the signatures then the new XREF seq
    // wil be initialized to NOT ISSUED.
    if (numberOfPrevRecords === 0) {
      return "NOT ISSUED";
    } else {
      //If PREVS were all selected then the next open routing after the CC process should be the same as
      // the current sequence.
      let openRoutingType = currentRouting ;

      for (const signature of signatures) {
        console.log(
          "Checking to see if this is OPEN Routing: " +
            signature.signature.routingType
        );

        if (isRoutingOpen(signature.signature.routingType)) {
          openRoutingType = signature.signature.routingType;
          break;
        }
      }

      return openRoutingType;
    }
  };

  const handleClickOpen = () => {
    setPreviewOn(true);

    console.log(signatures);

    const openRouting = getFirstOpenRouting();
    console.log("Cut CHIT OPEN Routing:" + openRouting);

    setCutChitRouting(openRouting);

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
    return (
      <div>
        <Typography
          variant="h6"
          style={{ paddingLeft: "10px", paddingBottom: "7px" }}
        >
          {xref} sequence {xrefSequence} will be deprogressed.
        </Typography>
        <Typography
          variant="h6"
          style={{ paddingLeft: "10px", paddingBottom: "7px" }}
        >
          New Sequence will open to {cutChitRouting}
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

  const showPrevDetails = () => {
    const previewPrevDetails = [];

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
        {numberOfPrevRecords} PREVS
      </DialogContentText>
    );

    prevRecords.map((prevRecord, index) => {
      previewPrevDetails.push(
        <Typography
          key={prevRecord}
          variant="body2"
          style={{ paddingLeft: "20px" }}
        >
          {prevRecord[0].record.key} -> {prevRecord[0].record.routingTypeRaw}
          {/* {prevRecord[0].record.signatureID} */}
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

    //Show Prev Records
    prevRecords.map((prevRecord, index) => {
      console.log(
        `PREV: ${prevRecord[0].record.signatureID} , ${prevRecord[0].record.xrefId} ,  ${prevRecord[0].record.xrefSeq},  ${prevRecord[0].record.routingTypeRaw}, ${prevRecord[0].record.dateTime} ${prevRecord[0].record.oqes}`
      );
    });

    const cutChit = new CutChitSignService(
      xref,
      xrefSequence,
      cutChitRouting,
      routings,
      userInfo,
      deficiency,
      process,
      changeReason,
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
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseReviewSubmitPage} color="primary">
              Cancel
            </Button>
            <Button onClick={executeKickAndPrevSigns} color="primary">
              Execute
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};

export default ReviewAndSubmitCutChit;
