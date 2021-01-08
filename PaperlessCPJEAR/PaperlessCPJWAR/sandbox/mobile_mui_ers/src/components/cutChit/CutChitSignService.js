import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE } from "../../Constants";

const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log("Response===" + response);
  console.log(response.data);
};

const displayErrors = error => {
  console.log("Code: " + error.response.status);
  console.log("Status: " + error.response.statusText);
  console.log(error.response.data);
};

const localServerUser = "weblogic";
const localServerPass = "welcome1";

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

//The DXC CC Service requires ERS routings and status to be passed in.  For CPJ joints there is only ONE routing in ERS. (e.g.  P2 -> Joint Finish - P2)  
//We will always call open on the passed in ERS routing in order to deprogress correctly and reopen this routing.  The PREV'ing of the CPJ Signatures will be 
//handled as a separate EB Cut Chit Service.
const initERSRoutings = ersRoutings => {
  const ccRoutingsArray = [];

  ersRoutings
    ? ersRoutings.map(ersRouting => {
        console.log("All: " + JSON.stringify(ersRoutings));
        console.log("Operation: " + ersRoutings[0].operation);

        const operation = ersRoutings[0].operation;

        const record = {
          operation: operation,
          status: "OPEN"
        };

        ccRoutingsArray.push(record);
      })
    : null;

  return ccRoutingsArray;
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
    ersRoutings,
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
    this.ersRoutings = ersRoutings;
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
    // this.routingsArray = initRoutingsArray(openRecords, prevRecords, kickedRecords);
    this.routingsArray = initERSRoutings(ersRoutings);
  }
  initCutChitJoint() {
    console.log("Initialize Cut Chit Joint ->" + this.xref);

    const payloadInitCCJoint = {
      xrefId: this.xref,
      currentRouting: null, //Handled on web service end.  Current Routing needs to be queried from the state transition table.
      // hull: this.hull,
      hull: "123",
      // jointNo: this.jointNumber,
      jointNo: "Joint-123",
      lastModified: null, //Timestamp handled on web service end.  Should be timestamped and persisted to DB at the very last moment.
      lastModifiedUser: this.userID,
      // processType: this.processType,
      processType: "P2",
      status: "O", //Initial Joint Record inserted should always be Open = "O"
      currentXrefSeq: this.seq
    };

    const url = `/PPLSCPJ/rest/initializeJoint`;

    axios
      .post(url, JSON.stringify(payloadInitCCJoint), {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
      .then(
        response => {
          // displaySuccessfulResults(response);

          if (response.data.success) {
            //notify(response.data.message, SUCCESS);
            // this.dxcStatusNextJob(this.xrefId, this.currentXrefSeq, response.data.data.currentRouting);
            this.handleSubmit(this.xrefId);
            displaySuccessfulResults(response);
          }
        },
        error => {
          displayErrors(error);
          notify(error.toString(), ERROR);
        }
      );
  }

  executeCPJCutChit() {
    // this.userID = userInfo.userid;
    // this.userBadge = userInfo.badge;
    // console.log(userInfo.givenname + " badgeee:" +userInfo.badge + " id:"+userInfo.userid)

    const payloadCPJ = initPrevAndKickRecordsPayload(
      this.kickedRecords,
      this.prevRecords,
      this.userID,
      this.userBadge
    );

    const url = "/PPLSCPJ/rest/cutChit";
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, payloadCPJ, {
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
            // this.initCutChitJoint();
            this.executeERSCutChit();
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

  executeERSCutChit() {
    const payloadERS = {
      xref: this.xref,
      seq: this.seq,
      event_code: "CC",
      cause_code: this.cause_code, //Deficiency
      reason_code: this.reason_code, //Process
      reason_and_cause: this.reason_and_cause,
      change_reason: this.change_reason,
      routing: this.routingsArray
    };

    console.log(JSON.stringify(payloadERS));
    // notify(JSON.stringify(payload));

    const url = EBDT_BASE + "/rest/cpj/routing";
    const user = "EQACPJSign";
    const pwd = "LDAP?test1";

    axios
      .put(url, payloadERS, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          console.log(response);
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
