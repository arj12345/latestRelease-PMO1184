import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { MOBILE_ERS_BASE, EBDT_BASE, CREDS_LOCAL, CREDS_ERS, P2_FINAL_NDT } from "../../Constants";
import { convertRouting2ERS, convertRoutingNameToDesktop } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload"
import { cpjP2, polyOrLead, allLEADTypes, poly } from "../helpers/processTypeCheck";
import LeadFinalSignoff from '../sign/finalSignOffERS/LEAD/LeadFinalSignoff';
import PolyFinalSignoff from '../sign/finalSignOffERS/POLY/PolyFinalSignoff';
import CPJFinalSignoff from '../sign/finalSignOffERS/P2/CPJFinalSignoff';

const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log(response.data);
};

const displayErrors = error => {
  console.log("Code: " + error.response.status);
  console.log("Status: " + error.response.statusText);
  console.log(error.response.data);
};

const getCollectionOQEsFormattedList = collectionOQEs => {
  const collectionOQEsData = [];

  collectionOQEs.map((oqes, index) => {

    const oqeCollectionRecord = {
      id: {
        signatureId: oqes.id.signatureId,
        counter1: oqes.id.counter1,
        counter2: oqes.id.counter2,
        xrefSeq: oqes.id.xrefSeq,
        xrefId: oqes.id.xrefId,
        attachmentId: oqes.id.attachmentId,
      },
      collectionName: oqes.collectionName,
      displayName: oqes.displayName,
      name: oqes.name,
      value: oqes.value,
      oqeType: oqes.oqeType
    };

    collectionOQEsData.push(oqeCollectionRecord)
  })

  return collectionOQEsData
}

const oneAURecord = (record, userID, userBadge, signTypeAU, jointNumber, hull, processType) => {
  console.log(userID + " Badge:" + userBadge);

  // console.log("One AU Record " + record.correctiveSignerBadge + " Corrective Signer=" + record.correctiveSignerId);
  return {
    processType: processType,
    originalSignatureId: record.signatureID,
    condition: "",
    jointNumber: jointNumber,
    hull: hull,
    routingSignatureRecord: {
      xrefId: record.xrefId,
      xrefSeq: record.xrefSeq,
      signType: signTypeAU,
      username: userID, // Single Sign On ID
      badge: userBadge,  // SS Badge
      correctiveSignerId: record.correctiveSignerId ? record.correctiveSignerId : record.username,  //Corrective user from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      correctiveSignerBadge: record.correctiveSignerBadge ? record.correctiveSignerBadge : record.badge,  //Corrective badge from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      routingType: record.routingTypeRaw,
      subRoute: record.subRoute,
      comments: "",
      dateTime: null,
      id: null,
    },
    routingOqeList: [],
    fillerOqeList: [],
    oqeCollections: getCollectionOQEsFormattedList(record.oqesCollection)
  };
};

const combineReasonAndCause = (process, deficiency) => {
  const processNumber = process.substring(0, 1).trim()
  const processString = process.substring(3, process.length).trim()

  const deficiencyCharacter = deficiency.substring(0, 1).trim()
  const deficiencyString = deficiency.substring(3, deficiency.length).trim()


  return processNumber + deficiencyCharacter + " " + processString + " " + deficiencyString;
};

const initPrevAndKickRecordsPayload = (
  kickedRecords,
  prevRecords,
  recordToOpen,
  userID,
  userBadge,
  comment,
  processCode,
  processDescription,
  deficiencyCode,
  deficiencyDescription,
  userDept,
  previousSeq,
  jointNumber,
  hull,
  openRecordForPrevs,
  processType,
  lastModified,
  lastPrevRouting
) => {
  const allRecords = [];

  console.log(kickedRecords)

  if (recordToOpen != null) {
    allRecords.push(oneAURecord(recordToOpen, userID, userBadge, "O", jointNumber, hull, processType));
  }

  kickedRecords.map((kickRecord, index) => {
    allRecords.push(oneAURecord(kickRecord, userID, userBadge, "K", jointNumber, hull, processType));
  });

  prevRecords.map((prevRecord, index) => {
    // console.log(
    //   ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
    // );
    allRecords.push(oneAURecord(prevRecord, userID, userBadge, "P", jointNumber, hull, processType));
  });

  return {
    signaturesWithOqesAndFillers: allRecords,
    comment: comment,
    processCode: processCode,
    processDescription: processDescription,
    deficiencyCode: deficiencyCode,
    deficiencyDescription: deficiencyDescription,
    userDept: userDept,
    userId: userID,
    userBadge: userBadge,
    previousSeq: previousSeq,
    openRecordForPrevs: openRecordForPrevs,
    lastModified: lastModified,
    lastPrev: lastPrevRouting
  };
};

export default class AdminUpdateReworkSignAllJoints {
  constructor(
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
  ) {
    this.xref = xref;
    this.xrefSequence = xrefSequence;
    this.kickedRecords = kickedRecords;
    this.prevRecords = prevRecords;
    this.recordToOpen = recordToOpen;
    this.userInfo = userInfo;
    this.userID = userInfo.surname.toUpperCase();
    this.userBadge = userInfo.badge;
    this.userDept = userInfo.departmentnumber;
    this.handleClose = handleClose;
    this.handleSubmit = handleSubmit;
    this.setLoadingAction = setLoadingAction;
    this.process = process;
    this.deficiency = deficiency;
    //this.processDefComment = combineReasonAndCause(process, deficiency);
    this.comment = changeReason;
    this.previousSeq = previousSeq;
    this.openDisplayRecord = openDisplayRecord;
    this.jointNumber = jointNumber;
    this.hull = hull;
    this.dxcNextJob = dxcNextJob;
    this.dxcCPJStatus = dxcCPJStatus;
    this.processType = processType;
    this.overallData = overallData;
    this.isJointButtWeld = isJointButtWeld;
    this.lastPrevRouting = lastPrevRouting;
  }
  executeSign() {

    console.log("***** BEGIN AU Rework Execution  *******")
    console.log(`CPJ Status and NextJob set to: ${this.openDisplayRecord}`)
    console.log("Step 1 AUR: Set ERS CPJ Status and NextJob")

    console.log("OPEN DISPLAY RECORD")
    console.log(this.openDisplayRecord)

    console.log("RECORD TO OPEN")
    console.log(this.recordToOpen)

    let cpjStatus
    let nextJob

    // need to trim off the layer part of the string here so we can convert it accordingly
    if (this.openDisplayRecord.startsWith("WELD INT OR FINAL")) {
      cpjStatus = convertRoutingNameToDesktop("WELD INT OR FINAL", this.processType);
      nextJob = convertRoutingNameToDesktop("WELD INT OR FINAL", this.processType);
    }
    // need to trim off the layer part of the string
    else if (this.openDisplayRecord.startsWith("PLY LAYER")) {
      nextJob = "PLY LAYER"
    }
    // need to trim off the layer part of the string
    else if (this.openDisplayRecord.startsWith("PLY CHECK")) {
      nextJob = "PLY CHECK"
    }
    else if(this.openDisplayRecord === "COMPLETE"){
      cpjStatus = "SOLD"
      nextJob = "COMPLM"
    }
    else if(this.openDisplayRecord === "FILE RT FILM PACKS"){
      // in this case, we have preved up to RECORDS REVIEW with RT, we will transition to FILE RT FILM PACKS and set cpj status to SOLD
        cpjStatus = "SOLD"
        nextJob = "RTFILE"
    }
    else {
      cpjStatus = convertRoutingNameToDesktop(this.openDisplayRecord, this.processType);
      nextJob = convertRoutingNameToDesktop(this.openDisplayRecord, this.processType);
    }


    if ((poly(this.processType) && this.dxcNextJob == nextJob) || allLEADTypes(this.processType) || (this.dxcCPJStatus == cpjStatus && this.dxcNextJob == nextJob)) {
      //NO CHANGES TO CPJ STATUS OR NEXTJOB, SKIP THE /routing service
      //FOR NOW ALSO SKIP LEAD PROCESS TYPES
      console.log("SKIPPING SERVICE")
      this.executeCPJReworkService()
    }
    else {
      const urlAndPayload = getURLAndPayload(this.processType, this.xref, this.xrefSequence, cpjStatus, nextJob)
      const url = urlAndPayload.url
      const payload = urlAndPayload.payload

      axios.post(url, payload, CREDS_ERS).then(response => {

        //Check for failed response.  Notify User if this part fails and do not proceed further with CPJ Rework Service
        if (response.data.status.status === "Failed") {
          this.handleClose();
          this.handleSubmit(this.xref);
          this.setLoadingAction(false);
          notify(response.data.status.description, ERROR)
        } else {
          console.log(response)
          this.executeCPJReworkService()
        }
      })
    }
  }

  finalOQESignoff_DXCS(routingFromAUR) {
    let finalSignOff;

    if(this.processType === "P1"){
      finalSignOff = new CPJFinalSignoff(this.xref, this.xrefSequence, "Sign", "Mobile P1 Records Review Signoff", this.isJointButtWeld, routingFromAUR, this.processType);
    }
    else if(this.processType === "P2"){
      finalSignOff = new CPJFinalSignoff(this.xref, this.xrefSequence, "Sign", "Mobile P2 Final NDT Signoff", this.isJointButtWeld, routingFromAUR, this.processType);
    }
    else if(allLEADTypes(this.processType)){
      finalSignOff = new LeadFinalSignoff(this.xref, this.xrefSequence, "Sign", "Mobile LEAD Final Signoff", false, routingFromAUR);
    }
    else if(poly(this.processType)){
      finalSignOff = new PolyFinalSignoff(this.xref, this.xrefSequence, "Sign", "Mobile POLY Final Signoff", false, routingFromAUR);
    }

    finalSignOff&&finalSignOff.sign().then(() => {
      console.log("Final OQE Signoff Completed.")
      this.setLoadingAction(false);
      this.handleClose();
      this.handleSubmit(this.xref);
    }).catch(error => {
      console.log("Final OQE Signoff Failed.")
      notify("Final OQE Signoff Failed.", ERROR);
      this.setLoadingAction(false);
      this.handleClose();
      this.handleSubmit(this.xref);
    })
  }

  //This CPJ Side service will only execute if the CPJ Status/NextJob DXC Service passed.
  executeCPJReworkService() {

    console.log("Step 2 AUR: CPJ AU Rework Service")

    const processCode = this.process.substring(0, 1).trim()
    const processDescription = this.process.substring(3, this.process.length).trim()

    const deficiencyCode = this.deficiency.substring(0, 1).trim()
    const deficiencyDescription = this.deficiency.substring(3, this.deficiency.length).trim()

    const lastModified = this.overallData[0].lastModified;

    const payload = initPrevAndKickRecordsPayload(
      this.kickedRecords,
      this.prevRecords,
      this.recordToOpen,
      this.userID,
      this.userBadge,
      this.comment,
      processCode,
      processDescription,
      deficiencyCode,
      deficiencyDescription,
      this.userDept,
      this.previousSeq,
      this.jointNumber,
      this.hull,
      this.openDisplayRecord,
      this.processType,
      lastModified,
      this.lastPrevRouting
    );

    const url = `${MOBILE_ERS_BASE}/adminUpdateRework`;

    axios
      .post(url, payload, CREDS_LOCAL)
      .then(
        response => {
          if (response.data.success) {
            notify(response.data.message, SUCCESS);
            displaySuccessfulResults(response);
            
            if(this.openDisplayRecord === "COMPLETE" || this.openDisplayRecord === "FILE RT FILM PACKS"){
              this.finalOQESignoff_DXCS(this.openDisplayRecord)
            }
            else{
              this.setLoadingAction(false);
              this.handleClose();
              this.handleSubmit(this.xref);
            }
          }
        },
        error => {
          displayErrors(error);
          if (error.response.data.message) {
            notify(error.response.data.message, ERROR);
          }
          else {
            notify(error.toString(), ERROR);
          }
          //this.handleClose();
          //this.handleSubmit(this.xref);
          this.setLoadingAction(false);
        }
      );
  }
}
