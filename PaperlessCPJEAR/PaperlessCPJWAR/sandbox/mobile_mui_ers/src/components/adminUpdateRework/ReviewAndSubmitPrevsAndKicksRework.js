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
import AdminUpdateReworkSignAllJoints from "./AdminUpdateReworkSignAllJoints";
import { MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants"
import axios from "axios";
import { checkForRTPerformed } from '../helpers/rtChecker';
import { getNextRoutingFromPrev} from '../helpers/P1StateTransitionLogic';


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
  xrefSequence,
  kickedRecords,
  prevRecords,
  handleClose,
  userInfo,
  handleSubmit,
  comment,
  fullListOfRecords,
  previousSeq,
  openDisplayRecord,
  setOpenDisplayRecord,
  routingsSummary,
  recordToOpen,
  currentRouting,
  jointNumber,
  hull,
  dxcNextJob,
  dxcCPJStatus,
  processType,
  stopLightStatus,
  overallData,
  bayDesignReqs,
  leadTrade,
  jointType,
  signatures,
  isJointButtWeld,
  info,
  specialConditions,
  allSeqSignatures,
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [previewOn, setPreviewOn] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [process, setProcess] = useState("");
  const [deficiency, setDeficiency] = useState("");
  const [changeReason, setChangeReason] = useState("");
  const [lastPrevRouting, setLastPrevRouting] = useState("")

  // function getNextRoutingFromPrev() {
  //   const allRecords = []
  //   let rtCondition = ""

  //   console.log("TESTTTTT")
  //   console.log(prevRecords)

  //   const lastPrev = prevRecords[prevRecords.length - 1]
  //   setLastPrevRouting(lastPrev.routingTypeRaw)

  //   console.log(lastPrev)

  //   prevRecords.map((prevRecord, index) => {
  //     allRecords.push(oneSignatureRecord(prevRecord));
  //   });

  //   let exclusionInspection = false;

  //   if (processType === "LEADP1") {
  //     const exclusionValue = bayDesignReqs.leadInstallReq.exclusionInspPanelSide
  //     if (exclusionValue) {
  //       exclusionInspection = true
  //     }
  //   }

  //   if(lastPrev.routingTypeRaw === "RECORDS REVIEW" && processType === "P1"){
  //     if(checkForRTPerformed(signatures)){
  //       rtCondition = "RT_YES"
  //     }
  //     else{
  //       rtCondition = "RT_NO"
  //     }
  //   }

  //   const payload = {
  //     listOfSignatures: allRecords,
  //     stopLightStatus: stopLightStatus,
  //     exclusionInspection: exclusionInspection,
  //     action: "REWORK",
  //     leadTrade: leadTrade,
  //     jointType: jointType,
  //     rtCondition: rtCondition
  //   }

  //   //console.log("LAST PREV IS " + lastPrev)
  //   const wsURL = `${MOBILE_ERS_BASE}/getNextStateWithConditionCheck`;

  //   axios
  //     .post(wsURL, payload, CREDS_LOCAL)
  //     .then(
  //       response => {
  //         debugger
  //         setOpenDisplayRecord(response.data.data)
  //       })
  //     .catch(error => {
  //       console.log(error);
  //     })
  // };
  // const oneSignatureRecord = (record) => {
  //   return {
  //     signature: {
  //       xrefId: record.xrefId,
  //       xrefSeq: record.xrefSeq,
  //       signType: "S",
  //       username: record.username,
  //       badge: record.badge,
  //       routingType: record.routingTypeRaw,
  //       subRoute: record.subRoute,
  //       comments: record.comments,
  //       dateTime: record.rawDate,
  //       changeNumber: record.changeNumber,
  //       id: record.signatureID
  //     },
  //     oqes: record.oqesCollection,
  //     processType: processType
  //   };

  // }


  const handleClickOpen = async () => {
    setPreviewOn(true);

    let prevsContainWeldIntOrFinal = false;

    if (prevRecords.length > 0) {
      console.log(prevRecords[prevRecords.length - 1])
      //
      prevsContainWeldIntOrFinal = checkForWeldIntOrFinal()
      //const lastPrev = prevRecords[prevRecords.length - 1]
      // getNextRoutingFromPrev()
      const response = await getNextRoutingFromPrev("REWORK", allSeqSignatures, processType, xrefSequence, prevRecords, setLastPrevRouting, bayDesignReqs, userInfo, info, specialConditions, stopLightStatus, leadTrade, jointType)
      const resData = await response.data
      // openRouting = await response.data.data

       //Set the nextRouting data if correct
       setOpenDisplayRecord(resData.data)

      // resData.success ? setCutChitRouting(resData.data) : (failureMessage = resData.message)

    }

    if (prevRecords.length > 0 && !isCurrentRoutingInPrevs()) {
      notify("You cannot prev ahead until the current routing " + currentRouting + " has been signed (or preved if available)", WARNING);
    }
    else if (kickedRecords.length === 0 && prevRecords.length === 0 && !recordToOpen) {
      notify("No Records selected to be Prev'd or Kicked.", WARNING);
    }
    else if (checkForGoodSignAfterPrevs()) {
      notify("There is a good signature after the point in which you are trying to prev, in order to prev, kick everything below, and do another rework to prev", WARNING);
    }
    else if (checkForMissingPrevs(prevsContainWeldIntOrFinal)) {
      notify("For preving, must prev every signature consecutively up until the routing to open", WARNING);
    }
    else if (processType === "P2" && checkWeldIntOrFinalSigns()) {
      //notify("You have prev'd too many signs for a weld layer, please make sure the number of prevs is not higher than the welder count for a given layer.", WARNING)
    }
    else if (prevRecords.length > 0 && processType === "POLY" && checkPolyStoplightStatus()) {

    }
    else {
      setProcess(document.getElementById("AUR_PROCESS_DD").value.toUpperCase());
      setDeficiency(document.getElementById("AUR_DEFICIENCY_DD").value.toUpperCase());
      setChangeReason(document.getElementById("AUR_CHANGEREASON_DD").value.toUpperCase());

      setOpen(true); //Only open up the dialog if there are at least one kick records or if we have kick and prev records.  Zero prevs with at least one kick is allowed.
    }
  };

  const checkForWeldIntOrFinal = () => {
    let i
    for (i in prevRecords) {
      if (prevRecords[i].routingTypeRaw === "WELD INT OR FINAL") {
        // there is a weld int or final record
        return true
      }
    }
    // there is not a weld int or final record
    return false
  }

  const checkForRefitPrev = () => {
    let i
    for (i in prevRecords) {
      if (prevRecords[i].routingTypeRaw === "REFIT") {
        // there is a refit record
        return true
      }
    }
    // there is not a refit record
    return false
  }

  const isCurrentRoutingInPrevs = () => {
    let i
    for (i in prevRecords) {
      if (prevRecords[i].routingTypeRaw === currentRouting) {
        // there is a currentRouting record
        return true
      }
    }
    // there is not a currentRouting record
    return false
  }

  const handleCloseReviewSubmitPage = () => {
    setPreviewOn(false);

    setOpen(false);
  };

  const checkForMissingPrevs = (prevsContainWeldIntOrFinal) => {
    let record;
    let prevRecord;

    let consecutivePrevs = 0;
    let skippedRecords = 0;

    //let foundFirstNonPrev = false

    for (record in fullListOfRecords) {
      let foundPrev = false;
      for (prevRecord in prevRecords) {
        if (fullListOfRecords[record].key === prevRecords[prevRecord].key) {
          // If a record was skipped and you now found another prev, return missing prev is true
          if (skippedRecords > 0) {
            return true;
          }

          consecutivePrevs++
          foundPrev = true;
          break;
        }

      }
      if (foundPrev === false) {
        // Set the first found non prev to be the record to open
        /*if(foundFirstNonPrev === false && consecutivePrevs>0){
            setOpenDisplayRecord(fullListOfRecords[record].routingTypeDisplay)
            foundFirstNonPrev = true;
        }*/

        // Can ignore weld int or finals IF there are weld int or finals in the list of prevs(will be checked seperately later)
        if (consecutivePrevs > 0) {
          if (!(prevsContainWeldIntOrFinal && fullListOfRecords[record].routingTypeRaw === "WELD INT OR FINAL")) {
            skippedRecords++;
          }
        }
      }
    }

    // if(foundFirstNonPrev === false && fullListOfRecords){
    //   transitionUsingRoutingsSummary(fullListOfRecords)
    // }

    // No missing prevs
    return false;

  }

  const yellowAndGreenStopLightValidation = (status) => {
    let record
    let prevRecord
    let consecutivePlyLayers = 0

    console.log("FULL LIST OF RECORDS")
    console.log(fullListOfRecords)

    console.log("PREV RECORDS")
    console.log(prevRecords)

    //fullListOfRecords.filter

    const listWithoutKicks = fullListOfRecords.filter(
      record => record.signType !== "K"
    );

    for (prevRecord of prevRecords) {
      listWithoutKicks.push(prevRecord)
    }

    console.log("LIST NO KICKS")
    console.log(listWithoutKicks)

    for (record of listWithoutKicks) {
      //for (prevRecord of prevRecords) {
        if (record.routingTypeRaw === "PLY LAYER" || record.routingTypeRaw === "PLY CHECK") {
          if (record.routingTypeRaw === "PLY LAYER") {
            consecutivePlyLayers++
            if (record.subRoute == 2) {
              if (consecutivePlyLayers > 1) {
                console.log("FAILED at 1st check")
                notify("The current stop light status is " + status + ", you must prev PLY LAYER and PLY CHECK routings in the proper order", WARNING)
                return true
              }
            }
            else if (record.subRoute != 1) {
              if (consecutivePlyLayers > 3) {
                console.log("FAILED at 2nd check")
                notify("The current stop light status is " + status + ", you must prev PLY LAYER and PLY CHECK routings in the proper order", WARNING)
                return true
              }
            }
          }
          if (record.routingTypeRaw === "PLY CHECK") {
            console.log("Consecutive ply layers before hitting check was " + consecutivePlyLayers + " for layer " + record.subRoute)
            if (record.subRoute == 1) { // if we are on the first layer, we only need one ply layer before the ply check
              if (consecutivePlyLayers != 1) {
                console.log("FAILED at 3rd check")
                notify("The current stop light status is " + status + ", you must prev PLY LAYER and PLY CHECK routings in the proper order", WARNING)
                return true
              }
              consecutivePlyLayers = 0
            }
            else {
              if (consecutivePlyLayers != 3) {
                console.log("FAILED at 4th check")
                notify("The current stop light status is " + status + ", you must prev PLY LAYER and PLY CHECK routings in the proper order", WARNING)
                return true
              }
              consecutivePlyLayers = 0
            }
          }
        }
      //}
    }
    return false
  }

  const redStopLightValidation = () => {
    let record
    let prevRecord
    let consecutivePlyLayers = 0

    const listWithoutKicks = fullListOfRecords.filter(
      record => record.signType !== "K"
    );

    for (prevRecord of prevRecords) {
      listWithoutKicks.push(prevRecord)
    }

    console.log("LIST NO KICKS")
    console.log(listWithoutKicks)

    for (record of listWithoutKicks) {
      //for (prevRecord of prevRecords) {
        if (record.routingTypeRaw === "PLY LAYER" || record.routingTypeRaw === "PLY CHECK") {
          if (record.routingTypeRaw === "PLY LAYER") {
            consecutivePlyLayers++
            if (consecutivePlyLayers > 1) {
              notify("The current stop light status is RED, you must prev PLY LAYER and PLY CHECK routings in the proper order", WARNING)
              return true
            }
          }
          if (record.routingTypeRaw === "PLY CHECK") {
            if (consecutivePlyLayers != 1) {
              notify("The current stop light status is RED, you must prev PLY LAYER and PLY CHECK routings in the proper order", WARNING)
              return true
            }
            consecutivePlyLayers = 0
          }
        }
      //}
    }
    return false
  }

  const checkPolyStoplightStatus = () => {
    let error = false;
    let prevRecord

    let status = stopLightStatus
    //If PLY PRE is one of the routings being prev'd we need to grab the stoplight status off of it
    for (prevRecord of prevRecords) {
      console.log("PREV RECORD")
      console.log(prevRecord)
      if (prevRecord.routingTypeRaw === "PLY PRE") {
        let oqe
        const oqesCollection  = prevRecord.oqesCollection 
        for(oqe of oqesCollection ){
           if(oqe.name === "POLY_STOPLIGHT_STATUS"){
             status = oqe.value
           }
        }
      }
    }

    if (status === "GREEN" || status === "YELLOW") {
      error = yellowAndGreenStopLightValidation(status)
    }
    else if (status === "RED") {
      error = redStopLightValidation()
    }

    return error
  }

  const checkWeldIntOrFinalSigns = () => {
    let prevRecord

    let record

    let layers = new Map()

    for (record in fullListOfRecords) {
      if (fullListOfRecords[record].routingTypeRaw === "WELD INT OR FINAL") {
        const layerNumber = fullListOfRecords[record].subRoute
        const welderCountOQE = fullListOfRecords[record].oqesCollection.filter(oqe => (oqe.name === "WELDER_COUNT"))
        const welderCountValue = welderCountOQE[0].value;
        const allWeldIntOrFinalLayerSignatures = fullListOfRecords.filter(sig => (sig.subRoute === layerNumber));
        // Only want to pull good signatures from current sequence, in case of cut chit > rework > preving from last seq, we dont want to consider those good sigs
        const allGoodSignatures = allWeldIntOrFinalLayerSignatures.filter(sig => ((sig.signType === "S" || sig.signType === "P") && sig.xrefSeq === xrefSequence));

        //if we are trying to prev past already completed or signed layers
        if (allGoodSignatures.length == parseInt(welderCountValue)) {
          layers.set(layerNumber, true);
        }
        else {
          if (!layers.has(layerNumber)) {
            layers.set(layerNumber, false);
          }
        }

      }
    }

    let passedWeldIntOrFinal = false

    for (prevRecord in prevRecords) {

      console.log(layers);

      if (prevRecords[prevRecord].routingTypeRaw === "WELD INT OR FINAL") {
        passedWeldIntOrFinal = true

        const layerNumber = prevRecords[prevRecord].subRoute
        const welderCountOQE = prevRecords[prevRecord].oqesCollection.filter(oqe => (oqe.name === "WELDER_COUNT"))
        const finalLayerYesOQE = prevRecords[prevRecord].oqesCollection.filter(oqe => (oqe.name === "FINAL_LAYER"))
        let finalLayerValue = ""
        if (finalLayerYesOQE[0]) {
          finalLayerValue = finalLayerYesOQE[0].value;
        }
        const welderCountValue = welderCountOQE[0].value;
        const allWeldIntOrFinalLayerSignatures = prevRecords.filter(sig => (sig.subRoute === layerNumber));

        //MAY NEED TO ALSO MAKE SURE WE ARE ON FINAL LAYER HERE TO AVOID ISSUES
        if (allWeldIntOrFinalLayerSignatures.length < parseInt(welderCountValue) && finalLayerValue == "YES") {
          notify("You cannot prev ahead to FINAL NDT until layer " + (layerNumber) + " is complete.", WARNING)
          return true
        }
        else if (allWeldIntOrFinalLayerSignatures.length > parseInt(welderCountValue)) {
          notify("You have prev'd too many signs for weld layer " + layerNumber + ", please make sure the number of prevs is not higher than the welder count for a given layer.", WARNING)
          return true
          //NEED TO GO THROUGH FULL LIST or atleast grab each layer number so we know how may layers there are and to check on each
        }
        else if (allWeldIntOrFinalLayerSignatures.length < parseInt(welderCountValue)) {
          console.log("layer numb")
          console.log(layerNumber)
          if (layerNumber != 1) {
            console.log("we are in")
            console.log(layers.get(layerNumber - 1))
            if (layers.get(layerNumber - 1) == false) {
              notify("You cannot prev ahead to layer " + layerNumber + " until layer " + (layerNumber - 1) + " is complete.", WARNING)
              return true
            }
          }
        }
        else if (allWeldIntOrFinalLayerSignatures.length == parseInt(welderCountValue)) {
          if (layerNumber != 1) {
            if (layers.get(layerNumber - 1) == false) {
              notify("You cannot prev ahead to layer " + layerNumber + " until layer " + (layerNumber - 1) + " is complete.", WARNING)
              return true
            }
          }

          layers.set(layerNumber, true)

        }

      }
    }

    for (prevRecord in prevRecords) {
      if (passedWeldIntOrFinal === true && prevRecords[prevRecord].routingTypeRaw === "FINAL NDT") {

        for (const [key, value] of layers.entries()) {
          if (value == false) {
            notify("You cannot prev past weld int or final until all layers are complete.", WARNING)
            return true
          }
        }
      }
    }

    return false

  }

  const checkForGoodSignAfterPrevs = () => {
    let record;
    let prevRecord;

    let foundPrev = false;
    for (record in fullListOfRecords) {
      if (foundPrev === false) {
        for (prevRecord in prevRecords) {
          if (fullListOfRecords[record].key === prevRecords[prevRecord].key) {
            foundPrev = true;
            break;
          }
        }
      }
      if (foundPrev === true) {
        console.log("FOUND!!")
        console.log(fullListOfRecords[record].signType)
        if (!(fullListOfRecords[record].xrefSeq === previousSeq) && (fullListOfRecords[record].signType === "S" || fullListOfRecords[record].signType === "P")) { //if record is a good sign from this sequence
          return true;
        }
      }
    }

    // No Good Signatures After Prevs
    return false;

  }

  // const transitionUsingRoutingsSummary = (fullListOfRecords) =>{
  //   let record = fullListOfRecords[fullListOfRecords.length - 1]

  //   let i

  //   let nextRouting = false;

  //   for(i in routingsSummary){
  //     if(nextRouting === true){
  //       setOpenDisplayRecord(routingsSummary[i].routingType)
  //     }
  //     else{
  //       if(routingsSummary[i].routingType === record.routingTypeRaw){
  //         nextRouting = true
  //       }
  //     }
  //   }

  // }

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
          {/* {kickRecord[0].cm} - ({kickRecord[0].record.key}){" "}  - {kickRecord[0].cm}*/}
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
          {changeReason.length === 0 ? "*Change Reason field cannot be empty"
            : null}
        </Typography>
      </>
    );
  };

  const showSummary = () => {
    // console.log("Process=" + process)
    // console.log("length=" + process.length)
    // console.log("deficiency=" + deficiency)
    // console.log("length=" + deficiency.length)
    // console.log("changeReason=" + changeReason)
    // console.log("length=" + changeReason.length)

    if (
      process.length === 0 ||
      deficiency.length === 0 ||
      (changeReason.length === 0)
    ) {
      return showMissingInputErrorMessage();
    } else {
      return showDetails();
    }
  };

  const showDetails = () => {

    return (
      <div>
        {openDisplayRecord === "COMPLETE" 
        ? 
        <Typography
        variant="h6"
        style={{ paddingLeft: "10px", paddingBottom: "7px" }}
      >
        The xref will be set to COMPLETE
      </Typography>
        :
        <Typography
        variant="h6"
        style={{ paddingLeft: "10px", paddingBottom: "7px" }}
      >
        The routing {openDisplayRecord} will be opened
      </Typography>
        }
        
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

  const showExecuteButton = () => {
    let disableExecuteButton = false;

    if (
      process.length === 0 ||
      deficiency.length === 0 ||
      (changeReason.length === 0)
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
        `KICK: ${kickRecord.signatureID} , ${kickRecord.xrefId} , ${kickRecord.xrefSeq}, ${kickRecord.routingTypeRaw}, ${kickRecord.dateTime} ${kickRecord.oqesCollection}`
      );
      console.log(
        `Kick Records OQE Length ${kickRecord.oqesCollection&&kickRecord.oqesCollection.length}`
      );
    });

    //Show Prev Records
    prevRecords.map((prevRecord, index) => {
      console.log(
        `PREV: ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingTypeRaw}, ${prevRecord.dateTime} ${prevRecord.oqesCollection}`
      );
    });

    const prevAndKickedRecords = new AdminUpdateReworkSignAllJoints(
      xref,
      xrefSequence,
      userInfo,
      kickedRecords,
      prevRecords,
      recordToOpen,
      handleClose,
      handleSubmit,
      setLoadingAction,
      process,
      deficiency,
      changeReason,
      previousSeq,
      openDisplayRecord,
      jointNumber,
      hull,
      dxcNextJob,
      dxcCPJStatus,
      processType,
      overallData,
      isJointButtWeld,
      lastPrevRouting
    );

    prevAndKickedRecords.executeSign();

    // setLoadingAction(false);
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

export default ReviewAndSubmitPrevsAndKicksRework;
