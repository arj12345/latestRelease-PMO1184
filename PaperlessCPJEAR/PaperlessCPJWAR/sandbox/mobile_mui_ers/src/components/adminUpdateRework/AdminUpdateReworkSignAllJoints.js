import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import {MOBILE_ERS_BASE} from "../../Constants";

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
    const value = oqe.value;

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

const oneAURecord = (record, userID, userBadge, signTypeAU) => {
  console.log(userID + " Badge:" + userBadge);

  // console.log("One AU Record " + record.correctiveSignerBadge + " Corrective Signer=" + record.correctiveSignerId);
  return {
    processType: "P2",
    originalSignatureId: record.signatureID,
    condition: "",
    jointNumber: "",
    hull: "",
    routingSignatureRecord: {
      xrefId: record.xrefId,
      xrefSeq: record.xrefSeq,
      signType: signTypeAU,
      username: userID, // Single Sign On ID
      badge: userBadge,  // SS Badge
      correctiveSignerId: record.correctiveSignerId  ? record.correctiveSignerId : record.username,  //Corrective user from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      correctiveSignerBadge: record.correctiveSignerBadge ? record.correctiveSignerBadge : record.badge,  //Corrective badge from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      routingType: record.routingTypeRaw,
      subRoute: record.subRoute,
      comments: "",
      dateTime: null,
      id: null,
    },
    routingOqeList: getOQEFormattedList(record.oqes),
    fillerOqeList: getFillersFormattedList(record.fillers),
  };
};
  
const combineReasonAndCause = (process, deficiency) => {
    const processNumber = process.substring(0, 1).trim()
    const processString = process.substring(3, process.length).trim()

    const deficiencyCharacter = deficiency.substring(0, 1).trim()
    const deficiencyString = deficiency.substring(3, deficiency.length).trim()


    return processNumber+deficiencyCharacter + " " + processString + " " + deficiencyString;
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
  previousSeq
) => {
  const allRecords = [];

console.log(kickedRecords)

  if(recordToOpen!=null){
      allRecords.push(oneAURecord(recordToOpen, userID, userBadge, "O"));
  }

  kickedRecords.map((kickRecord, index) => {
    allRecords.push(oneAURecord(kickRecord, userID, userBadge, "K"));
  });

  prevRecords.map((prevRecord, index) => {
    // console.log(
    //   ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
    // );
    allRecords.push(oneAURecord(prevRecord, userID, userBadge, "P"));
  });

  return {
       signaturesWithOqesAndFillers: allRecords,
       comment: comment,
       processCode: processCode,
       processDescription: processDescription,
       deficiencyCode: deficiencyCode,
       deficiencyDescription: deficiencyDescription,
       userDept: userDept,
       previousSeq: previousSeq
        };
};

export default class AdminUpdateReworkSignAllJoints {
  constructor(
    xref,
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
    previousSeq
  ) {
    this.xref = xref;
    this.kickedRecords = kickedRecords;
    this.prevRecords = prevRecords;
    this.recordToOpen = recordToOpen;
    this.userInfo = userInfo;
    this.userID = userInfo.userid;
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
  }
  executeSign() {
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
      this.recordToOpen,
      this.userID,
      this.userBadge,
      this.comment,
      processCode,
      processDescription,
      deficiencyCode,
      deficiencyDescription,
      this.userDept,
      this.previousSeq
    );

    const url = `${MOBILE_ERS_BASE}/adminUpdateRework`;
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, payload, {
        auth: {
          username: user,
          password: pwd
        }
      })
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
          if(error.response.data.message){
            notify(error.response.data.message, ERROR);
          }
          else{
            notify(error.toString(), ERROR);
          }
          this.handleClose();
          this.handleSubmit(this.xref);
          this.setLoadingAction(false);
        }
      );
  }
}
