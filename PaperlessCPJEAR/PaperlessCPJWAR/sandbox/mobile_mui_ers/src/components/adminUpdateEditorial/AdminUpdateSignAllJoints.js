import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE, MOBILE_ERS_BASE, CREDS_LOCAL, CREDS_ERS } from "../../Constants";
import { convertRouting2ERS, convertRoutingNameToDesktop } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload"
import { cpjP2, polyOrLead, allLEADTypes, poly } from "../helpers/processTypeCheck";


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

const getOQEFormattedList = oqes => {
  const cpjSignOQEData = [];
  // const cpjSignFillerData = [];

  oqes.map((oqe, index) => {
    const name = oqe.id.name;
    const value = oqe.value.toUpperCase();

    // console.log(`Signing ${name}=${value}`);

    const oqeRecord = {
      id: {
        name: name,
        signatureId: 0
      },
      counter: index,
      value: value
    };

    cpjSignOQEData.push(oqeRecord);
  });

  return cpjSignOQEData;
};

const getFillersFormattedList = fillers => {
  const cpjSignFillerData = [];

  fillers.map((filler, index) => {
    const fillerOqeRecord = {
      id: {
        counter: filler.id.counter,
        signatureId: 0
      },
      fillerMatSize: filler.fillerMatSize,
      fillerMatType: filler.fillerMatType,
      fillerMic: filler.fillerMic
    };

    cpjSignFillerData.push(fillerOqeRecord);
  });

  return cpjSignFillerData;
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
      },
      collectionName: oqes.collectionName,
      displayName: oqes.displayName,
      name: oqes.name,
      value: oqes.value
    };

    collectionOQEsData.push(oqeCollectionRecord)
  })

  return collectionOQEsData
}

const oneAURecord = (record, prevKickComment, userID, userBadge, signTypeAU, jointNumber, hull, processType, stopLightStatus) => {
  // console.log(userID + " Badge:" + userBadge);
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
      comments: prevKickComment,
      dateTime: null,
      id: null,
    },
    stopLightStatus: stopLightStatus,
    routingOqeList: getOQEFormattedList(record.oqes),
    fillerOqeList: getFillersFormattedList(record.fillers),
    oqeCollections: getCollectionOQEsFormattedList(record.oqesCollection)
  };
};

const initPrevAndKickRecordsPayload = (
  kickedRecords,
  prevRecords,
  userID,
  userBadge,
  comment,
  processCode,
  processDescription,
  deficiencyCode,
  deficiencyDescription,
  userDept,
  jointNumber,
  hull,
  processType,
  stopLightStatus,
  lastModified,
  exclusionInspection
) => {
  const allRecords = [];

  kickedRecords.map((kickRecord, index) => {
    allRecords.push(oneAURecord(kickRecord[0].record, kickRecord[0].cm, userID, userBadge, "K", jointNumber, hull, processType, stopLightStatus));
  });

  prevRecords.map((prevRecord, index) => {
    // console.log(
    //   ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
    // );
    allRecords.push(oneAURecord(prevRecord[0].record, prevRecord[0].cm, userID, userBadge, "P", jointNumber, hull, processType, stopLightStatus));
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
    lastModified: lastModified,
    exclusionInspection: exclusionInspection
  };
};

const getCPJStatusNextJob = (kickedRecords) => {
  let cpjStatusAndNextJob = "";
  if (kickedRecords.length > 0) {
    kickedRecords.slice(0, 1).map((kickRecord) => {
      cpjStatusAndNextJob = kickRecord[0].record.routingTypeRaw;
    });
  }

  return cpjStatusAndNextJob;
}

//If there are zero pending kick records then call getCurrentRouting Service to get correct current Routing
const getCurrentRouting = async (xref, xrefSequence, cpjStatusNextJob, kickedRecords) => {

  console.log("Step 2 AUE: Get Current Routing CPJ function call.")

  let currentCPJRouting = cpjStatusNextJob;

  if (kickedRecords.length === 0) {
    const response = await axios.get(`${EBDT_BASE}${MOBILE_ERS_BASE}/getCurrentRouting/${xref}/${xrefSequence}`, CREDS_LOCAL);
    currentCPJRouting = await response.data.data[0].routingType;
  }

  return currentCPJRouting;

};

export default class AdminUpdateSignAllJoints {
  constructor(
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
  ) {
    this.xref = xref;
    this.xrefSequence = xrefSequence;
    this.kickedRecords = kickedRecords;
    this.prevRecords = prevRecords;
    this.userInfo = userInfo;
    this.userID = userInfo.surname.toUpperCase();
    this.userBadge = userInfo.badge;
    this.userDept = userInfo.departmentnumber;
    this.handleClose = handleClose;
    this.handleSubmit = handleSubmit;
    this.setLoadingAction = setLoadingAction;
    this.process = process;
    this.deficiency = deficiency;
    this.comment = changeReason;
    this.cpjStatusNextJob = getCPJStatusNextJob(kickedRecords);
    this.jointNumber = jointNumber;
    this.hull = hull;
    this.dxcNextJob = dxcNextJob;
    this.dxcCPJStatus = dxcCPJStatus;
    this.processType = processType;
    this.stopLightStatus = stopLightStatus;
    this.overallData = overallData;
    this.bayDesignReqs = bayDesignReqs;
  }

  cleanup() {
    this.handleClose();
    this.handleSubmit(this.xref);
    this.setLoadingAction(false);
  }

  setERS_CPJStatusAndNextJob_DXCS(response) {

    console.log(`Pending Kick Records Length: ${this.kickedRecords.length} - CPJ Status and NextJob: ${this.cpjStatusNextJob}`)

    // const statusNextJob2ERS = this.kickedRecords.length > 0 ? this.cpjStatusNextJob :getCurrentRouting(this.xref, this.xrefSequence);
    getCurrentRouting(this.xref, this.xrefSequence, this.cpjStatusNextJob, this.kickedRecords).then(statusNextJob2ERS => {

      console.log("Step 3 AUE: Set ERS CPJ Status and NextJob")
      console.log("Get Current Routing Function returned value: " + statusNextJob2ERS)

      let cpjStatus = convertRouting2ERS(statusNextJob2ERS);
      let nextJob = convertRoutingNameToDesktop(statusNextJob2ERS, this.processType);

      //Check to see if there are no changes to cpjStatus and NextJob, skip ERS service, cleanup and display notifications
      //if ((this.dxcCPJStatus == cpjStatus && this.dxcNextJob == nextJob) || allLEADTypes(this.processType)) {
      
    if ((poly(this.processType) && this.dxcNextJob == nextJob) || allLEADTypes(this.processType) || (this.dxcCPJStatus == cpjStatus && this.dxcNextJob == nextJob)) {  
      console.log("SKIPPING SERVICE")  
      this.cleanup();
        notify(response.data.message, SUCCESS);
      }
      else {
        const urlAndPayload = getURLAndPayload(jointType, xref, xrefSequence, cpjStatus, nextJob)
        const url = urlAndPayload.url
        const cpjStatusNextJobPayload = urlAndPayload.payload

        axios.post(url, cpjStatusNextJobPayload, CREDS_ERS).then(response => {

          if (response.data.status.status === "Failed") {
            this.cleanup();
            notify(response.data.status.description, ERROR)
          } else {
            this.cleanup();
            displaySuccessfulResults(response);
            notify(response.data.message, SUCCESS);
          }
        })
      }
    }
    ).catch((error) => {
      console.log("AUE ERROR: Unable to get the current CPJ routing.")
      this.cleanup();
    })

  }

  //This CPJ Side service will only execute if the CPJ Status/NextJob DXC Service passed.
  executeSign() {
    // console.log(userInfo.givenname + " badgeee:" +userInfo.badge + " id:"+userInfo.userid)
    console.log("***** BEGIN AUE Editorial Step 1: Run CPJ EB AUE Service.")

    const processCode = this.process.substring(0, 1).trim()
    const processDescription = this.process.substring(3, this.process.length).trim()

    const deficiencyCode = this.deficiency.substring(0, 1).trim()
    const deficiencyDescription = this.deficiency.substring(3, this.deficiency.length).trim()

    const lastModified = this.overallData[0].lastModified;

    let exclusionInspection = false;

    if (this.processType === "LEADP1") {
      const exclusionValue = this.bayDesignReqs.leadInstallReq.exclusionInspPanelSide
      if (exclusionValue) {
        exclusionInspection = true
      }
    }

    const payload = initPrevAndKickRecordsPayload(
      this.kickedRecords,
      this.prevRecords,
      this.userID,
      this.userBadge,
      this.comment,
      processCode,
      processDescription,
      deficiencyCode,
      deficiencyDescription,
      this.userDept,
      this.jointNumber,
      this.hull,
      this.processType,
      this.stopLightStatus,
      lastModified,
      exclusionInspection
    );

    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/adminUpdateEditorial`;

    axios
      .post(url, payload, CREDS_LOCAL)
      .then(
        response => {
          if (response.data.success) {
            displaySuccessfulResults(response);
            this.setERS_CPJStatusAndNextJob_DXCS(response);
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
          //this.cleanup();
          this.setLoadingAction(false);
        }
      );
  }
}
