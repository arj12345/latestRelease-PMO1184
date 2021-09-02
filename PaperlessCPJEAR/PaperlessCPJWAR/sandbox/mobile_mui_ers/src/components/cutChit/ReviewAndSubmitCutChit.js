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
import { MOBILE_ERS_BASE, CREDS_LOCAL, P2_WELDINT_OR_FINAL } from "../../Constants"
import axios from "axios";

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
  handleSubmit,
  jointNumber,
  hull,
  isJointButtWeld,
  nextJob,
  fullListOfRecords,
  processType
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

  const OPEN = "OPEN";
  const PREV = "PREV";

  const invalidOpenPrevOrdering = () => {

    if (numberOfPrevRecords === 0) {
      //Nothing was PREVd and everything is left open. OK
      return false;
    } else if (fullListOfRecords.length === numberOfPrevRecords) {
      //Everything was PREVd. OK
      return false;
    } else {
      let invalidConditionFound = false;

      let firstOpenFound = false;
      let firstPrevFound = false;
      let firstWeldIntOrFinalOpenFound = false;
      let lastAction = "";

      for (const signature of fullListOfRecords) {
        //console.log(fullListOfRecords)
        //console.log(signature)
        //console.log(signature.routingTypeRaw)

        const routingDisplayName = signature.routingTypeDisplay;
        // console.log(routingDisplayName)

        //If we are on WELD INT or FINAL routing we need to make sure that if a open on this routing was found then the rest of WELD I/F are open as well.
        if (routingDisplayName.startsWith(P2_WELDINT_OR_FINAL)) {
          let nextWeldIFroutingPrev = false;
          if (isRoutingOpen(routingDisplayName)) {
            firstWeldIntOrFinalOpenFound = true;
          } else {
            nextWeldIFroutingPrev = true;
          }

          if (firstWeldIntOrFinalOpenFound) {
            if (nextWeldIFroutingPrev) {
              invalidConditionFound = true;
              break;
            }
          }
        }

        if (!firstOpenFound && !firstPrevFound) {
          if (isRoutingOpen(signature.routingTypeRaw)) {
            firstOpenFound = true;
          } else {
            firstPrevFound = true;
          }
        }

        if (firstOpenFound && firstPrevFound) {
          //If both have been found then we need to make sure that the next routing Type will always match the last.

          if (isRoutingOpen(signature.routingTypeRaw)) {
            if (lastAction !== OPEN) {
              invalidConditionFound = true;
            }
          } else {
            if (lastAction !== PREV) {
              invalidConditionFound = true;
            }
          }
        } else if (firstOpenFound && !firstPrevFound) {
          invalidConditionFound = true;
          break;
        } else if (firstPrevFound && !firstOpenFound) {
          if (isRoutingOpen(routingDisplayName)) {
            firstOpenFound = true;
            lastAction = OPEN;
          } else {
            firstPrevFound = true;
            lastAction = PREV;
          }
        }
      }

      return invalidConditionFound;
    }
  };

  const isRoutingOpen = routingType => {
    let routingIsPrevd = false;

    prevRecords.map((prevRecord, index) => {
      const prevRoutingType = prevRecord[0].record.routingTypeDisplay;

      if (prevRoutingType === routingType) {
        routingIsPrevd = true;
      }
    });

    if (routingIsPrevd) {
      return false;
    } else {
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
      let openRoutingType = currentRouting;

      for (const signature of fullListOfRecords) {
        console.log(fullListOfRecords)
        if (isRoutingOpen(signature.routingTypeRaw)) {
          openRoutingType = signature.routingTypeRaw;
          break;
        }
      }

      return openRoutingType;
    }
  };


  function getNextRoutingFromPrev() {
    const allRecords = []

    prevRecords.map((prevRecord, index) => {
      allRecords.push(oneSignatureRecord(prevRecord[0].record));
    });

    const payload = {
      listOfSignatures: allRecords
    }

    //console.log("LAST PREV IS " + lastPrev)
    const wsURL = `${MOBILE_ERS_BASE}/getNextStateWithConditionCheck`;

    axios
      .post(wsURL, payload, CREDS_LOCAL)
      .then(
        response => {
          setCutChitRouting(response.data.data)
        })
      .catch(error => {
        console.log(error);
      })
  };

  const oneSignatureRecord = (record) => {
    return {
      signature: {
        xrefId: record.xrefId,
        xrefSeq: record.xrefSeq,
        signType: "S",
        username: record.username,
        badge: record.badge,
        routingType: record.routingTypeRaw,
        subRoute: record.subRoute,
        comments: record.comments,
        dateTime: record.rawDate,
        changeNumber: record.changeNumber,
        id: null
      },
      oqes: record.oqes,
      fillers: record.fillers,
      processType: processType
    };

  }

  const handleClickOpen = () => {
    setPreviewOn(true);

    //let openRouting = "";

    if (numberOfPrevRecords === 0) {
      setCutChitRouting("NOT ISSUED");
    }
    else if (numberOfPrevRecords > 0) {
      console.log(prevRecords)
      console.log(prevRecords[prevRecords.length - 1])
      console.log(prevRecords[prevRecords.length - 1][0])
      //const lastPrev = prevRecords[prevRecords.length - 1][0].record
      getNextRoutingFromPrev()
    }

    //const openRouting = getFirstOpenRouting();

    console.log("THIS IS THE ROUTING TO OPEN TO " + cutChitRouting)

    //setCutChitRouting(openRouting);

    //Below element ids MUST match up with dropdown selection IDs in order to get user values.
    setProcess(document.getElementById("CC_PROCESS_DD").value.toUpperCase());
    setDeficiency(document.getElementById("CC_DEFICIENCY_DD").value.toUpperCase());
    setChangeReason(document.getElementById("CC_CHANGEREASON_DD").value.toUpperCase());

    setOpen(true); //Only open up the dialog if there are at least one kick records or if we have kick and prev records.  Zero prevs with at least one kick is allowed.
  };

  const handleCloseReviewSubmitPage = () => {
    setOpen(false);
  };

  const showExecuteButton = () => {
    let disableExecuteButton = false;

    if (
      process.length === 0 ||
      deficiency.length === 0 ||
      changeReason.length === 0
    ) {
      disableExecuteButton = true;
    } else if (invalidOpenPrevOrdering()) {
      disableExecuteButton = true;
    } else {
      disableExecuteButton = false;
    }

    return (
      <>
        <Button
          onClick={executeCutChit}
          disabled={disableExecuteButton}
          color="primary"
        >
          Execute
        </Button>
      </>
    );
  };

  const showDetails = () => {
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

  const showOutOfOrderErrorMessage = () => {
    return (
      <>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          Selected PREVs must be in proper order.
        </Typography>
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
    } else if (invalidOpenPrevOrdering()) {
      return showOutOfOrderErrorMessage();
    } else {
      return showDetails();
    }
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
          {prevRecord[0].record.routingTypeRaw}
        </Typography>
      );
    });

    return previewPrevDetails;
  };

  //Web Service call code goes here to execute kick and prev signs
  const executeCutChit = () => {
    setLoadingAction(true);

    const cutChit = new CutChitSignService(
      xref,
      xrefSequence,
      currentRouting,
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
      setLoadingAction,
      jointNumber,
      hull,
      isJointButtWeld,
      nextJob
    );

    cutChit.execute();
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
            ... Executing Cut Chit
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
              {previewOn ? showPrevDetails() : null}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseReviewSubmitPage} color="primary">
                Cancel
            </Button>
              {showExecuteButton()}
            </DialogActions>
          </Dialog>
        )}
    </>
  );
};

export default ReviewAndSubmitCutChit;
