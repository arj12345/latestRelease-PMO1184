import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE } from "../../Constants";

const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log("Response==="+response);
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

const oneAURecord = (
  record,
  prevKickComment,
  userID,
  userBadge,
  signTypeAU
) => {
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
      // username: userID, // Single Sign On ID
      // badge: userBadge,  // SS Badge
      username: "kgagne",
      badge: "065194",
      correctiveSignerId: record.correctiveSignerId
        ? record.correctiveSignerId
        : record.username, //Corrective user from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      correctiveSignerBadge: record.correctiveSignerBadge
        ? record.correctiveSignerBadge
        : record.badge, //Corrective badge from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      routingType: record.routingTypeRaw,
      comments: prevKickComment,
      dateTime: null,
      id: null
    },
    routingOqeList: getOQEFormattedList(record.oqes),
    fillerOqeList: getFillersFormattedList(record.fillers)
  };
};

const initPrevAndKickRecordsPayload = (
  kickedRecords,
  prevRecords,
  userID,
  userBadge
) => {
  const allRecords = [];

  kickedRecords.map((kickRecord, index) => {
    allRecords.push(
      oneAURecord(
        kickRecord[0].record,
        kickRecord[0].cm,
        userID,
        userBadge,
        "K"
      )
    );
  });

  prevRecords.map((prevRecord, index) => {
    // console.log(
    //   ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
    // );
    allRecords.push(
      oneAURecord(
        prevRecord[0].record,
        prevRecord[0].cm,
        userID,
        userBadge,
        "P"
      )
    );
  });

  return { signaturesWithOqesAndFillers: allRecords };
};

const getFirstCharacterCode = completeString => {
  return completeString ? completeString.substring(0, 1).trim() : "";
};

const combineReasonAndCause = (process, deficiency) => {
  return process + "  " + deficiency;
};

const initRoutingsArray = (openRecords, prevRecords, kickedRecords) => {
  const ccRoutingsArray = [];

  openRecords.map((openRecord, index) => {
    const operation = openRecord[0].record.operation;

    const record = {
      operation: operation,
      status: "OPEN"
    };

    ccRoutingsArray.push(record);
  });

  prevRecords.map((prevRecord, index) => {
    const operation = prevRecord[0].record.operation;

    // console.log("Operation: " + JSON.stringify(prevRecord))
    // console.log("Operation: " + operation)

    const record = {
      operation: operation,
      status: "PREV"
    };

    ccRoutingsArray.push(record);
  });

  return ccRoutingsArray;
};

export default class CutChitSignService {
  constructor(
    xref,
    seq,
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
  ) {
    this.xref = xref;
    this.seq = seq;
    this.kickedRecords = kickedRecords;
    this.prevRecords = prevRecords;
    this.openRecords = openRecords;
    this.userInfo = userInfo;
    this.userID = userInfo.userid;
    this.userBadge = userInfo.badge;
    this.handleClose = handleClose;
    this.handleSubmit = handleSubmit;
    this.setLoadingAction = setLoadingAction;
    this.cause_code = getFirstCharacterCode(deficiency);
    this.reason_code = getFirstCharacterCode(process);
    this.reason_and_cause = combineReasonAndCause(process, deficiency);
    this.change_reason = changeReason;
    this.routingsArray = initRoutingsArray(openRecords, prevRecords, kickedRecords);
  }
  executeSign() {
    const payload = {
      xref: this.xref,
      seq: this.seq,
      event_code: "CC",
      cause_code: this.cause_code, //Deficiency
      reason_code: this.reason_code, //Process
      reason_and_cause: this.reason_and_cause,
      change_reason: this.change_reason,
      routing: this.routingsArray
      // routing: [
      //   //   { operation: "LEAD TRADE FIT-UP", status: "PREV" }
      //     { operation: "Joint Finish - P2", status: "OPEN" }
      //     // { operation: "QA/NQC NDT INSPECTION", status: "OPEN" }
      //   ]
    };
    
    console.log(JSON.stringify(payload))
    // notify(JSON.stringify(payload));


    const url = EBDT_BASE + "/rest/cpj/routing";
    const user = "EQACPJSign";
    const pwd = "LDAP?test1";

    axios
      .put(url, payload, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          console.log(response)
          if (response) {
            notify(response.data.status.description, SUCCESS);

            this.handleClose();
            this.handleSubmit(this.xref);
            displaySuccessfulResults(response);
            this.setLoadingAction(false);
          } else {
            notify("Error trying to Cut Chit DXC", SUCCESS);

            this.handleClose();
            this.handleSubmit(this.xref);
            this.setLoadingAction(false);
          }
        },
        error => {
          displayErrors(error);
          notify(error.toString(), ERROR);
          this.handleClose();
          this.handleSubmit(this.xref);
          this.setLoadingAction(false);
        }
      );
  }
}
