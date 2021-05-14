import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE, MOBILE_ERS_BASE, CREDS_LOCAL, CREDS_ERS } from "../../Constants";
import {convertP2Routing2ERS} from "../helpers/cpjUtils";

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
      fillerMatType: filler.fillerMatSize,
      fillerMic: filler.fillerMic
    };

    cpjSignFillerData.push(fillerOqeRecord);
  });

  return cpjSignFillerData;
};

const oneAURecord = (record, prevKickComment, userID, userBadge, signTypeAU, jointNumber, hull) => {
  console.log(userID + " Badge:" + userBadge);

  // console.log("One AU Record " + record.correctiveSignerBadge + " Corrective Signer=" + record.correctiveSignerId);
  return {
    processType: "P2",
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
    routingOqeList: getOQEFormattedList(record.oqes),
    fillerOqeList: getFillersFormattedList(record.fillers),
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
  hull
) => {
  const allRecords = [];

  kickedRecords.map((kickRecord, index) => {
    allRecords.push(oneAURecord(kickRecord[0].record, kickRecord[0].cm, userID, userBadge, "K", jointNumber, hull));
  });

  prevRecords.map((prevRecord, index) => {
    // console.log(
    //   ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
    // );
    allRecords.push(oneAURecord(prevRecord[0].record, prevRecord[0].cm, userID, userBadge, "P", jointNumber, hull));
  });

  return {
    signaturesWithOqesAndFillers: allRecords,
    comment: comment,
    processCode: processCode,
    processDescription: processDescription,
    deficiencyCode: deficiencyCode,
    deficiencyDescription: deficiencyDescription,
    userDept: userDept,
  };
};

const getCPJStatusNextJob = (kickedRecords) => {
  let cpjNJ = "";
  if (kickedRecords.length > 0) {
    kickedRecords.slice(0, 1).map((kickRecord) => {
      cpjNJ = kickRecord[0].record.routingTypeRaw;
    });
  }

  return cpjNJ;
}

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
    dxcCPJStatus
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
  }
  executeSign() {
    console.log("***** BEGIN AU Editorial Execution  *******")
    console.log(`CPJ Status and NextJob set to: ${this.cpjStatusNextJob}`)
    console.log("Step 1 AUE: Set ERS CPJ Status and NextJob")

    let cpjStatus = convertP2Routing2ERS(this.cpjStatusNextJob);
    let nextJob = convertP2Routing2ERS(this.cpjStatusNextJob);

    if(this.dxcCPJStatus == cpjStatus && this.dxcNextJob == nextJob){
      //NO CHANGES TO CPJ STATUS OR NEXTJOB, SKIP THE /routing service
      console.log("SKIPPING SERVICE")
      this.executeCPJEditorialService()
    }
    else{
      const cpjStatusNextJobPayload = {
        xref: this.xref,
        seq: this.xrefSequence,
        cpj_status: cpjStatus,
        next_job: nextJob
      };

      axios.post(`${EBDT_BASE}/rest/cpj/routing`, cpjStatusNextJobPayload,CREDS_ERS).then(response => {

        //Check for failed response.  Notify User if this part fails and do not proceed further with CPJ Rework Service
        if (response.data.status.status === "Failed") {
          this.handleClose();
          this.handleSubmit(this.xref);
          this.setLoadingAction(false);
          notify(response.data.status.description, ERROR)
        } else {
          console.log(response)
          this.executeCPJEditorialService()
        }
      })
    }

  }

  //This CPJ Side service will only execute if the CPJ Status/NextJob DXC Service passed.
  executeCPJEditorialService() {
    // this.userID = userInfo.userid;
    // this.userBadge = userInfo.badge;
    // console.log(userInfo.givenname + " badgeee:" +userInfo.badge + " id:"+userInfo.userid)

    const processCode = this.process.substring(0, 1).trim()
    const processDescription = this.process.substring(3, this.process.length).trim()

    const deficiencyCode = this.deficiency.substring(0, 1).trim()
    const deficiencyDescription = this.deficiency.substring(3, this.deficiency.length).trim()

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
      this.hull
    );

    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/adminUpdateEditorial`;

    axios
      .post(url, payload,CREDS_LOCAL)
      .then(
        response => {
          if (response.data.success) {
            notify(response.data.message, SUCCESS);

            this.handleClose();
            this.handleSubmit(this.xref);
            displaySuccessfulResults(response);
            this.setLoadingAction(false);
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
          this.handleClose();
          this.handleSubmit(this.xref);
          this.setLoadingAction(false);
        }
      );
  }
}
