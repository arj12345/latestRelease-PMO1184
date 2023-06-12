import { CircularProgress, TextField } from "@material-ui/core/";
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
import { MOBILE_ERS_BASE, CREDS_LOCAL, POLY } from "../../Constants";
import { RepeatOneSharp } from "@material-ui/icons";
import notify, { ERROR, SUCCESS } from "../../components/alerts/notifier";
import { checkForRTPerformed } from "../helpers/rtChecker";
import { checkForSuperIntendentOverride } from "../overridesManagement/OverrideChecker";
import { allCPJ, cpjP2, cpjP1NN } from "../helpers/processTypeCheck";

import {
  determineRtViewerTransition,
  getNextRoutingFromPrev,
} from "../helpers/P1StateTransitionLogic";

const useStyles = makeStyles((theme) => ({
  cssOutlinedInput: {
    "&$cssFocused $notchedOutline": {
      borderColor: "#3498db !important",
    },
  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: "1px",
  },
  cssLabel: {
    "&$cssFocused": { color: "#3498db !important" },
  },
  buttonColor: {
    color: "#3498db !important",
  },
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
  processType,
  stopLightStatus,
  overallData,
  bayDesignReqs,
  leadTrade,
  jointType,
  info,
  specialConditions,
  overrides,
  allSeqSignatures,
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [previewOn, setPreviewOn] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [process, setProcess] = useState("");
  const [deficiency, setDeficiency] = useState("");
  const [changeReason, setChangeReason] = useState("");

  const validWorkOrder = React.useRef("")
  const validWorkOrderRequired = React.useRef(false)


  const [ccNumber, setCCNumber] = useState("");
  const [ccReason, setCCReason] = useState("");
  const [ccDate, setCCDate] = useState("");
  const [ccRemarks, setCCRemarks] = useState("");

  const [cutChitRouting, setCutChitRouting] = useState("");
  const [lastPrevRouting, setLastPrevRouting] = useState("");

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
      let lastAction = "";

      for (const signature of fullListOfRecords) {
        //console.log(fullListOfRecords)
        //console.log(signature)
        //console.log(signature.routingTypeRaw)
        if (!firstOpenFound && !firstPrevFound) {
          if (isRoutingOpen(processType, signature)) {
            firstOpenFound = true;
          } else {
            firstPrevFound = true;
          }
        }

        if (firstOpenFound && firstPrevFound) {
          //If both have been found then we need to make sure that the next routing Type will always match the last.

          if (isRoutingOpen(processType, signature)) {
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
          if (isRoutingOpen(processType, signature)) {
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

  const isRoutingOpen = (processType, signature) => {
    let routingIsPrevd = false;

    prevRecords.map((prevRecord, index) => {
      const currentSignatureRouting =
        processType === POLY
          ? signature.routingTypeDisplay
          : signature.routingTypeRaw;
      const prevRoutingType =
        processType === POLY
          ? prevRecord[0].record.routingTypeDisplay
          : prevRecord[0].record.routingTypeRaw;

      if (prevRoutingType === currentSignatureRouting) {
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
        console.log(fullListOfRecords);
        if (isRoutingOpen(processType, signature)) {
          openRoutingType = signature.routingTypeRaw;
          break;
        }
      }

      return openRoutingType;
    }
  };

  const handleClickOpen = async () => {
    setPreviewOn(true);

    let failureMessage;

    if (numberOfPrevRecords === 0) {
      setCutChitRouting("NOT ISSUED");
    } else if (numberOfPrevRecords > 0) {
      // console.log(prevRecords)
      // console.log(prevRecords[prevRecords.length - 1])
      // console.log(prevRecords[prevRecords.length - 1][0])

      const response = await getNextRoutingFromPrev(
        "CUT_CHIT",
        allSeqSignatures,
        processType,
        xrefSequence,
        prevRecords,
        setLastPrevRouting,
        bayDesignReqs,
        userInfo,
        info,
        specialConditions,
        stopLightStatus,
        leadTrade,
        jointType
      );
      const resData = await response.data;

      resData.success
        ? setCutChitRouting(resData.data)
        : (failureMessage = resData.message);
    }

    //const openRouting = getFirstOpenRouting();
    if (failureMessage) {
      notify(failureMessage, ERROR);
    } else {
      //Below element ids MUST match up with dropdown selection IDs in order to get user values.
      setProcess(document.getElementById("CC_PROCESS_DD").value.toUpperCase());
      setDeficiency(
        document.getElementById("CC_DEFICIENCY_DD").value.toUpperCase()
      );
      setChangeReason(
        document.getElementById("CC_CHANGEREASON_DD").value.toUpperCase()
      );

      setCCNumber(document.getElementById("CC_NUMBER").value.toUpperCase());
      setCCReason(document.getElementById("CC_REASON").value.toUpperCase());
      setCCDate(document.getElementById("CC_DATE").value.toUpperCase());
      setCCRemarks(document.getElementById("CC_REMARKS").value.toUpperCase());

      setOpen(true); //Only open up the dialog if there are at least one kick records or if we have kick and prev records.  Zero prevs with at least one kick is allowed.
    }
  };

  const handleCloseReviewSubmitPage = () => {
    setOpen(false);
  };

  const otherSelectedWithoutOverride = () => {
    if (changeReason && changeReason.trim() === "OTHER") {
      if (checkForSuperIntendentOverride(userInfo.badge, overrides)) {
        return false;
      } else {
        return true; // if no override found return true
      }
    }

    return false;
  };

  const showExecuteButton = () => {
    let disableExecuteButton = false;

    if (missingRequiredFields()) {
      disableExecuteButton = true;
    } else if (invalidOpenPrevOrdering()) {
      disableExecuteButton = true;
    } else if (processType === "P1" && otherSelectedWithoutOverride()) {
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
        {cutChitRouting === "COMPLETE" ? (
          <Typography
            variant="h6"
            style={{ paddingLeft: "10px", paddingBottom: "7px" }}
          >
            New Sequence will be created and the xref will be set to COMPLETE
          </Typography>
        ) : (
          <Typography
            variant="h6"
            style={{ paddingLeft: "10px", paddingBottom: "7px" }}
          >
            New Sequence will open to {cutChitRouting}
          </Typography>
        )}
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
          {process.length === 0 && "*Process field cannot be empty."}
        </Typography>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {deficiency.length === 0 && "*Deficiency field cannot be empty"}
        </Typography>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {changeReason.length === 0 && "*Change Reason field cannot be empty"}
        </Typography>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {cpjP1NN(processType) &&
            ccNumber.length === 0 &&
            "*CC Number field cannot be empty"}
        </Typography>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {cpjP1NN(processType) &&
            ccReason.length === 0 &&
            "*CC Reason Code field cannot be empty"}
        </Typography>

        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {cpjP1NN(processType) &&
            ccDate.length === 0 &&
            "*CC Date field cannot be empty"}
        </Typography>

        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          {cpjP1NN(processType) &&
            ccRemarks.length === 0 &&
            "*CC Remarks field cannot be empty"}
        </Typography>
      </>
    );
  };

  const showMissingOverrideMessage = () => {
    return (
      <>
        <Typography
          variant="body2"
          style={{ paddingLeft: "10px", paddingBottom: "5px", color: "red" }}
        >
          You cannot select "Other" as a reason for change without a super
          intendent override.
        </Typography>
      </>
    );
  };

  const missingRequiredFields = () => {
    let check = false;

    if (
      cpjP1NN(processType) &&
      (process.length === 0 ||
        deficiency.length === 0 ||
        changeReason.length === 0 ||
        ccNumber.length === 0 ||
        ccReason.length === 0 ||
        ccDate.length === 0 ||
        ccRemarks.length === 0)
    ) {
      check = true;
    } else if (
      process.length === 0 ||
      deficiency.length === 0 ||
      changeReason.length === 0
    ) {
      check = true;
    }

    return check;
  };

  const showSummary = () => {
    if (missingRequiredFields()) {
      return showMissingInputErrorMessage();
    } else if (invalidOpenPrevOrdering()) {
      return showOutOfOrderErrorMessage();
    } else if (processType === "P1" && otherSelectedWithoutOverride()) {
      return showMissingOverrideMessage();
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
        key={numberOfPrevRecords}
        style={{
          paddingTop: "15px",
          paddingBottom: "0px",
          marginBottom: "0px",
        }}
      >
        {numberOfPrevRecords} PREVS
      </DialogContentText>
    );

    prevRecords.map((prevRecord, index) => {
      previewPrevDetails.push(
        <Typography key={index} variant="body2" style={{ paddingLeft: "20px" }}>
          {prevRecord[0].record.routingTypeRaw}
        </Typography>
      );
    });

    return previewPrevDetails;
  };

  const showWorkOrderRequired = () => {

    if (!validWorkOrderRequired.current) {
      return null
    }

    const content = [];

    content.push(
      <Typography variant="body2" style={{ color: "red", paddingTop: "10px", paddingLeft: "5px" }}>
        Enter Valid Work Order
      </Typography>,
      <TextField id="VALID_WO" label="Work Order" inputProps={{ style: { textTransform: "uppercase" } }} />
    );

    return content;
  };

  //Web Service call code goes here to execute kick and prev signs
  const executeCutChit = () => {

    if (validWorkOrderRequired.current) {
      validWorkOrder.current = document.getElementById("VALID_WO").value.toUpperCase()
    }
    else {
      validWorkOrder.current = "";
    }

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
      ccNumber,
      ccReason,
      ccDate,
      ccRemarks,
      prevRecords,
      openRecords,
      handleClose,
      handleSubmit,
      setLoadingAction,
      jointNumber,
      hull,
      isJointButtWeld,
      nextJob,
      processType,
      overallData,
      lastPrevRouting,
      info,
      specialConditions,
      validWorkOrderRequired,
      validWorkOrder,
    );

    cutChit.execute();
  };

  return (
    <>
      <CustomButton text="Review and Submit" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          // disableBackdropClick
          disableEscapeKeyDown
          open={open}
          // onClose={handleCloseReviewSubmitPage}
          // onClose={(event, reason) => {
          //   if (reason !== 'backdropClick') {
          //       onClose(event, reason)
          //   }
          // }}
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
            {previewOn && showSummary()}
            {previewOn && showPrevDetails()}
            {showWorkOrderRequired()}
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
