import axios from "axios";
import {
  CREDS_ERS,
  CREDS_LOCAL,
  EBDT_BASE,
  INITIAL_CPJ_ROUTING,
  MOBILE_ERS_BASE,
  P2,
  POLY,
  POLY_PRE,
  P2_REFIT,
  LEADF1,
  LEADP1,
  LEADL3,
  LEADC4,
  LEADB4,
  LEADL6,
  F1_INITIAL,
  P1_INITIAL,
  L3_INITIAL,
  B4_INITIAL,
  C4_INITIAL,
  F4_INITIAL,
  L6_INITIAL

} from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { convertRouting2ERS, convertRoutingNameToDesktop } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload";
import CPJFinalSignoff from "../sign/finalSignOffERS/P2/CPJFinalSignoff";
import { cpjP2, polyOrLead, allLEADTypes } from "../helpers/processTypeCheck";

const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log("Response===" + response);
  console.log(response.data);
};

const signSuccessResultsCPJFormatted = (messageTitle, response) => {
  console.log(``);
  console.log(`******* Log BEGIN: ${messageTitle} ****************`);
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log(response.data);
  console.log(`******* Log END: ${messageTitle} ****************`);
};

const showResultsERSFormatted = (messageTitle, response) => {
  console.log(``);
  console.log(`******* Log BEGIN: ${messageTitle} ****************`);
  console.log("Show results from service call");
  console.log(response.data);
  console.log(`******* Log END: ${messageTitle} ****************`);
};

const displayErrors = error => {
  const code = error && error.response && error.response.status ? error.response.status : "?"
  const status = error && error.response && error.response.statusText ? error.response.statusText : "?"
  const data = error && error.response && error.response.data ? error.response.data : "?"
  console.log("Code: " + code);
  console.log("Status: " + status);
  console.log(data);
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

const oneAURecord = (
  index,
  record,
  prevKickComment,
  userID,
  userBadge,
  signTypeAU,
  jointNumber,
  hull,
  processType
) => {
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
      badge: userBadge, // SS Badge
      correctiveSignerId: record.correctiveSignerId
        ? record.correctiveSignerId
        : record.username, //Corrective user from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      correctiveSignerBadge: record.correctiveSignerBadge
        ? record.correctiveSignerBadge
        : record.badge, //Corrective badge from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
      routingType: record.routingTypeRaw,
      subRoute: record.subRoute,
      comments: prevKickComment,
      dateTime: null,
      id: null
    },
    routingOqeList: getOQEFormattedList(record.oqes),
    fillerOqeList: getFillersFormattedList(record.fillers),
    oqeCollections: getCollectionOQEsFormattedList(record.oqesCollection)
  };
};

const initPrevAndKickRecordsPayload = (
  xref,
  seq,
  cutChitRouting,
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
  processType
) => {

  const allRecords = [];

  console.log("Init PREV REcords: " + prevRecords);
  // console.log("Init PREV REcords Stringify: " + JSON.stringify(prevRecords));

  // kickedRecords.map((kickRecord, index) => {
  //   allRecords.push(
  //     oneAURecord(
  //       kickRecord[0].record,
  //       kickRecord[0].cm,
  //       userID,
  //       userBadge,
  //       "K"
  //     )
  //   );
  // });

  prevRecords.map((prevRecord, index) => {
    // console.log(
    //   ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
    // );
    allRecords.push(
      oneAURecord(
        index,
        prevRecord[0].record,
        prevRecord[0].cm,
        userID,
        userBadge,
        "P",
        jointNumber,
        hull,
        processType
      )
    );
  });

  return {
    xrefId: xref,
    xrefSeq: seq,
    cutChitRouting: cutChitRouting,
    signaturesWithOqesAndFillers: allRecords,
    comment: comment,
    processCode: processCode,
    processDescription: processDescription,
    deficiencyCode: deficiencyCode,
    deficiencyDescription: deficiencyDescription,
    userDept: userDept,
    userId: userID,
    userBadge: userBadge,
    processType: processType
  };
};

const getFirstCharacterCode = completeString => {
  return completeString ? completeString.substring(0, 1).trim() : "";
};

const combineReasonAndCause = (process, deficiency) => {

  //Both process and deficiency codes and descriptions are broken out by "-", split and trim using this as delimitter.
  //Codes and Descriptions should never be null or empty if dropdown list is properly formatted.
  const processSplit = process.split("-");
  const deficiencySplit = deficiency.split("-");

  return `${processSplit[0].trim()}${deficiencySplit[0].trim()} ${processSplit[1].trim()} ${deficiencySplit[1].trim()}`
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
    currentRouting,
    cutChitRouting,
    ersRoutings,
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
    nextJob,
    processType
  ) {
    this.xref = xref;
    this.seq = seq;
    this.currentRouting = currentRouting;
    this.cutChitRouting = cutChitRouting;
    this.ersRoutings = ersRoutings;
    this.prevRecords = prevRecords;
    this.openRecords = openRecords;
    this.userInfo = userInfo;
    this.userID = userInfo.surname.toUpperCase();
    this.userBadge = userInfo.badge;
    this.userDept = userInfo.departmentnumber;
    this.handleClose = handleClose;
    this.handleSubmit = handleSubmit;
    this.setLoadingAction = setLoadingAction;
    this.cause_code = getFirstCharacterCode(deficiency);
    this.reason_code = getFirstCharacterCode(process);
    this.reason_and_cause = combineReasonAndCause(process, deficiency);
    this.change_reason = changeReason;
    this.process = process;
    this.deficiency = deficiency;
    this.comment = changeReason;
    // this.routingsArray = initRoutingsArray(openRecords, prevRecords, kickedRecords);
    this.routingsArray = initERSRoutings(ersRoutings);
    this.jointNumber = jointNumber;
    this.hull = hull;
    this.isJointButtWeld = isJointButtWeld;
    this.nextJob = nextJob;
    this.processType = processType
  }

  //Real Step 1 called from Review and Submit.  If current Routing is "NOT ISSUED" then there is no need to run CPJ Service Step 1. 
  // Go directly to Step 3 call to ERS Cut Chit and set next job.  Alos no need to Partial Sign OQE values since there should be zero.
  execute() {
    if (this.currentRouting === INITIAL_CPJ_ROUTING) {
      this.executeERSCutChit_DXCS();
    }
    else {
      this.executeCPJCutChit();
    }
  }

  //Step 1
  executeCPJCutChit() {

    const processCode = this.process.substring(0, 1).trim()
    const processDescription = this.process.substring(3, this.process.length).trim()

    const deficiencyCode = this.deficiency.substring(0, 1).trim()
    const deficiencyDescription = this.deficiency.substring(3, this.deficiency.length).trim()

    const payloadCPJ = initPrevAndKickRecordsPayload(
      this.xref,
      this.seq,
      this.cutChitRouting,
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
      this.processType
    );

    // console.log("CPJ Cut Chit Payload " + payloadCPJ);
    console.log("CPJ Cut Chit Payload Stringify" + JSON.stringify(payloadCPJ));

    const url = `${MOBILE_ERS_BASE}/cutChit`;

    axios
      .post(url, payloadCPJ, CREDS_LOCAL)
      .then(
        response => {
          if (response.data.success) {
            signSuccessResultsCPJFormatted("Execute CPJ CC Step 1: ", response);

            // CPJ Cut Chit execution went through successfully now attempt to Partial Sign OQE values to the current Sequence of the XREF.  
            // DO NOT Attempt this on a Joint that is SOLD and nextJob is either COMPL or COMPLM. Request will fail and give you a 400 bad request.
            // 10/14/21 updated for POLY - DO NOT Attempt this on a POLY XREF.  Partial Sign to ERS is not needed for POLY
            if (!this.nextJob.startsWith("COMPL") && cpjP2(this.processType)) {
              this.partialOQESignoff_DXCS();
            } else {
              this.executeERSCutChit_DXCS();
            }
          }
        })
      .catch(error => {
        displayErrors(error);
        if (error.response.data.message) {
          notify(error.response.data.message, ERROR);
        } else {
          notify("Cut Chit CPJ Service Failed | " + error.toString(), ERROR);
        }
        this.handleClose();
        this.handleSubmit(this.xref);
        this.setLoadingAction(false);
      })
  }

  //Step 2
  partialOQESignoff_DXCS() {
    const partialCCSignoff = new CPJFinalSignoff(this.xref, this.seq, "Partial", this.comment, this.isJointButtWeld, this.currentRouting, this.processType);

    partialCCSignoff.sign().then(() => {

      // DXC OQEs were added as part of partial signoff for current routing.  Now do DXC side Cut Chit to depropgress joint.
      this.executeERSCutChit_DXCS();

      console.log("Partial Cut Chit OQE Signoff Completed.")
    }).catch(error => {
      console.log("Partial Cut Chit OQE Signoff Failed.")
      notify("Partial Cut Chit OQE Signoff Failed.", ERROR);
      this.handleSubmit(this.xref);
    })
  }

  //Step 4
  statusNextJob_DXCS(xref, sequence, routingFromCC) {

    //Since for CC we actually need to set the cpj status and nextJob on the next Sequence number we increment the INT form.
    const nextSequence = parseInt(sequence) + 1;

    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      nextSequence < 10
        ? `0${nextSequence.toString()}`
        : nextSequence.toString();
    let notIssuedRouting = "";

    switch (this.processType) {
      case P2:
        notIssuedRouting = P2_REFIT;
        break;
      case POLY:
        notIssuedRouting = POLY_PRE;
        break;
      case LEADF1:
        notIssuedRouting = F1_INITIAL;
        break;
      case LEADP1:
        notIssuedRouting = P1_INITIAL;
        break;
      case LEADL3:
        notIssuedRouting = L3_INITIAL;
        break;
      case LEADC4:
        notIssuedRouting = C4_INITIAL;
        break;
      case LEADF4:
        notIssuedRouting = F4_INITIAL;
        break;
      case LEADB4:
        notIssuedRouting = B4_INITIAL;
        break
      case LEADL6:
        notIssuedRouting = L6_INITIAL;
        break;
    }

    //On a CC from Mobile side we will set the nextJob for NOT ISSUED scenario to REFIT else set it to routingFromCC.
    const notIssuedOrNewRouting = routingFromCC === INITIAL_CPJ_ROUTING ? notIssuedRouting : routingFromCC;

    const urlAndPayload = getURLAndPayload(this.processType, xref, updatedSequence, convertRoutingNameToDesktop(routingFromCC, this.processType), convertRoutingNameToDesktop(notIssuedOrNewRouting, this.processType))
    const url = urlAndPayload.url;
    const payload = urlAndPayload.payload

    return axios
      .post(url, payload, CREDS_ERS)
      .then(response => {

        if (response.data.status.status === "Success") {
          notify(response.data.status.description, SUCCESS, 100000);
          this.handleClose();
          this.handleSubmit(this.xref);
          signSuccessResultsCPJFormatted("Final CC Step to set cpj status and nextJob", response);
          this.setLoadingAction(false);

          //this.getKafkaCode()
        } else {
          console.log(response);
          notify(response.data.status.description, ERROR, 20000);
          this.handleClose();
          this.handleSubmit(this.xref);
          this.setLoadingAction(false);
        }
      })
  }

  // Step 3.  
  executeERSCutChit_DXCS() {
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

    const url = EBDT_BASE + "/rest/cpj/routing";

    axios.put(url, payloadERS).then(
      response => {
        console.log(response);
        if (response.data.status.status === "Success") {
          //Main ERS Cut Chit execution went through successfully now update the cpj status and nextJob in ERS
          // if (!allLEADTypes(this.processType)) {
          this.statusNextJob_DXCS(this.xref, this.seq, this.cutChitRouting);
          // }
          // else {
          //   console.log(response);
          //   notify(response.data.status.description, SUCCESS, 100000);
          //   this.handleClose();
          //   this.handleSubmit(this.xref);
          //   this.setLoadingAction(false);
          // }

          // signSuccessResultsCPJFormatted("Step 3.  Execute Cut Chit Service ERS Side ", response);

        } else {
          notify("Error trying to Cut Chit DXC", SUCCESS);
          this.handleClose();
          // this.handleSubmit(this.xref);
          this.setLoadingAction(false);
        }
      })
      .catch(error => {
        displayErrors(error);
        notify(error.toString(), ERROR);
        this.handleClose();
        this.setLoadingAction(false);
      });
  }
}
