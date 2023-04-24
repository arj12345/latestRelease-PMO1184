import axios from "axios";
import {
  CREDS_ERS,
  CREDS_LOCAL,
  EBDT_BASE,
  INITIAL_CPJ_ROUTING,
  MOBILE_ERS_BASE,
  P1,
  P2,
  POLY,
  POLY_PRE,
  P2_REFIT,
  LEADF1,
  LEADP1,
  LEADL3,
  LEADC4,
  LEADF4,
  LEADB4,
  LEADL6,
  F1_INITIAL,
  P1_INITIAL,
  L3_INITIAL,
  B4_INITIAL,
  C4_INITIAL,
  F4_INITIAL,
  L6_INITIAL,
} from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import {
  convertRouting2ERS,
  convertRoutingNameToDesktop,
} from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload";
import CPJFinalSignoff from "../sign/finalSignOffERS/P2/CPJFinalSignoff";
import {
  allCPJ,
  polyOrLead,
  allLEADTypes,
  poly,
} from "../helpers/processTypeCheck";
import PolyFinalSignoff from "../sign/finalSignOffERS/POLY/PolyFinalSignoff";
import LeadFinalSignoff from "../sign/finalSignOffERS/LEAD/LeadFinalSignoff";

const consoleLogReport = (messageTitle, response) => {
  console.log(`************  BEGIN LOG: ${messageTitle} ****************`);
  console.log(`Status: ${response.statusText} Code: ${response.status}`);
  console.log(response.data);
  console.log(`***************  END LOG *********************`);
};

const displayErrors = (error) => {
  const code =
    error && error.response && error.response.status
      ? error.response.status
      : "?";
  const status =
    error && error.response && error.response.statusText
      ? error.response.statusText
      : "?";
  const data =
    error && error.response && error.response.data ? error.response.data : "?";
  console.log("Code: " + code);
  console.log("Status: " + status);
  console.log(data);
};

const getCollectionOQEsFormattedList = (collectionOQEs) => {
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
      oqeType: oqes.oqeType,
    };

    collectionOQEsData.push(oqeCollectionRecord);
  });

  return collectionOQEsData;
};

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
      id: null,
    },
    routingOqeList: [],
    oqeCollections: getCollectionOQEsFormattedList(record.oqesCollection),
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
  ccNumber,
  ccReason,
  ccDate,
  ccRemarks,
  userDept,
  jointNumber,
  hull,
  processType,
  lastModified,
  lastPrevRouting,
  info,
  specialConditions,
  rtType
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
    ccNumber: ccNumber,
    ccReason: ccReason,
    ccDate: ccDate,
    ccRemarks: ccRemarks,
    userDept: userDept,
    userId: userID,
    userBadge: userBadge,
    processType: processType,
    lastModified: lastModified,
    lastPrev: lastPrevRouting,
    rtType: rtType,
    info: JSON.stringify(info),
  };
};

const getFirstCharacterCode = (completeString) => {
  return completeString ? completeString.substring(0, 1).trim() : "";
};

const combineReasonAndCause = (process, deficiency) => {
  //Both process and deficiency codes and descriptions are broken out by "-", split and trim using this as delimitter.
  //Codes and Descriptions should never be null or empty if dropdown list is properly formatted.
  const processSplit = process.split("-");
  const deficiencySplit = deficiency.split("-");

  return `${processSplit[0].trim()}${deficiencySplit[0].trim()} ${processSplit[1].trim()} ${deficiencySplit[1].trim()}`;
};

//The DXC CC Service requires ERS routings and status to be passed in.  For CPJ joints there is only ONE routing in ERS. (e.g.  P2 -> Joint Finish - P2)
//We will always call open on the passed in ERS routing in order to deprogress correctly and reopen this routing.  The PREV'ing of the CPJ Signatures will be
//handled as a separate EB Cut Chit Service.
const initERSRoutings = (ersRoutings) => {
  const ccRoutingsArray = [];

  ersRoutings
    ? ersRoutings.map((ersRouting) => {
        console.log("All: " + JSON.stringify(ersRoutings));
        console.log("Operation: " + ersRoutings[0].operation);

        const operation = ersRoutings[0].operation;

        const record = {
          operation: operation,
          status: "OPEN",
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
      status: "OPEN",
    };

    ccRoutingsArray.push(record);
  });

  prevRecords.map((prevRecord, index) => {
    const operation = prevRecord[0].record.operation;

    // console.log("Operation: " + JSON.stringify(prevRecord))
    // console.log("Operation: " + operation)

    const record = {
      operation: operation,
      status: "PREV",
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
    specialConditions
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
    this.ccNumber = ccNumber;
    this.ccReason = ccReason;
    this.ccDate = ccDate;
    this.ccRemarks = ccRemarks;
    // this.routingsArray = initRoutingsArray(openRecords, prevRecords, kickedRecords);
    this.routingsArray = initERSRoutings(ersRoutings);
    this.jointNumber = jointNumber;
    this.hull = hull;
    this.isJointButtWeld = isJointButtWeld;
    this.nextJob = nextJob;
    this.processType = processType;
    this.overallData = overallData;
    this.lastPrevRouting = lastPrevRouting;
    this.info = info;
    this.specialConditions = specialConditions;
    this.rtType = specialConditions ? specialConditions.getRTType() : ""; //RT currently only applies to P1 NN
  }

  //Step 1 called from Review and Submit.  If current Routing is "NOT ISSUED" then there is no need to run CPJ Service Step 1.
  // Go directly to Step 3 call to ERS Cut Chit and set next job.  No need to Partial Sign OQE values since there should be zero.
  execute() {
    if (this.currentRouting === INITIAL_CPJ_ROUTING) {
      this.executeERSCutChit_DXCS();
    } else {
      this.executeCPJCutChit();
    }
  }

  //Step 1
  executeCPJCutChit() {
    const processCode = this.process.substring(0, 1).trim();
    const processDescription = this.process
      .substring(3, this.process.length)
      .trim();

    const deficiencyCode = this.deficiency.substring(0, 1).trim();
    const deficiencyDescription = this.deficiency
      .substring(3, this.deficiency.length)
      .trim();

    let lastModified = "";

    if (this.overallData[0]) {
      lastModified = this.overallData[0].lastModified;
    }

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
      this.ccNumber,
      this.ccReason,
      this.ccDate,
      this.ccRemarks,
      this.userDept,
      this.jointNumber,
      this.hull,
      this.processType,
      lastModified,
      this.lastPrevRouting,
      this.info,
      this.specialConditions,
      this.rtType
    );

    // console.log("CPJ Cut Chit Payload " + payloadCPJ);
    // console.log("CPJ Cut Chit Payload Stringify" + JSON.stringify(payloadCPJ));

    const url = `${MOBILE_ERS_BASE}/cutChit`;
    axios
      .post(url, payloadCPJ, CREDS_LOCAL)
      .then((response) => {
        if (response.data.success) {
          consoleLogReport("Execute CPJ CC Step 1: ", response);
          // CPJ Cut Chit execution went through successfully now attempt to Partial Sign OQE values to the current Sequence of the XREF.
          // DO NOT Attempt this on a Joint that is SOLD and nextJob is either COMPL or COMPLM. Request will fail and give you a 400 bad request.
          // 10/14/21 updated for POLY - DO NOT Attempt this on a POLY XREF.  Partial Sign to ERS is not needed for POLY
          // 11/1/21 updated for P1 - Do not attempt a partial if nextJob is RTFILE, the xref is already SOLD at this point.
          if (
            !this.nextJob.startsWith("COMPL") &&
            !this.nextJob.startsWith("RTFILE") &&
            allCPJ(this.processType)
          ) {
            this.partialOQESignoff_DXCS();
          } else {
            this.executeERSCutChit_DXCS();
          }
        }
      })
      .catch((error) => {
        displayErrors(error);
        if (error.response.data.message) {
          notify(error.response.data.message, ERROR);
        } else {
          notify("Cut Chit CPJ Service Failed | " + error.toString(), ERROR);
        }
        //this.handleClose();
        //this.handleSubmit(this.xref);
        this.setLoadingAction(false);
      });
  }

  //Step 2
  partialOQESignoff_DXCS() {
    const partialCCSignoff = new CPJFinalSignoff(
      this.xref,
      this.seq,
      "Partial",
      this.comment,
      this.isJointButtWeld,
      this.currentRouting,
      this.processType,
      this.reason_and_cause,
      this.ccNumber,
      this.ccReason,
      this.ccDate,
      this.ccRemarks
    );
    partialCCSignoff
      .sign()
      .then(() => {
        // DXC OQEs were added as part of partial signoff for current routing.  Now do DXC side Cut Chit to depropgress joint.
        this.executeERSCutChit_DXCS();

        console.log("Partial Cut Chit OQE Signoff Completed.");
      })
      .catch((error) => {
        console.log("Partial Cut Chit OQE Signoff Failed.");
        notify("Partial Cut Chit OQE Signoff Failed.", ERROR);
        this.handleSubmit(this.xref);
      });
  }

  finalOQESignoff_DXCS(updatedSequence, routingFromCC) {
    let finalSignOff;

    if (this.processType === "P1") {
      finalSignOff = new CPJFinalSignoff(
        this.xref,
        updatedSequence,
        "Sign",
        "Mobile P1 Records Review Signoff",
        this.isJointButtWeld,
        routingFromCC,
        this.processType,
        null
      );
    } else if (this.processType === "P2") {
      finalSignOff = new CPJFinalSignoff(
        this.xref,
        updatedSequence,
        "Sign",
        "Mobile P2 Final NDT Signoff",
        this.isJointButtWeld,
        routingFromCC,
        this.processType,
        null
      );
    } else if (allLEADTypes(this.processType)) {
      finalSignOff = new LeadFinalSignoff(
        this.xref,
        updatedSequence,
        "Sign",
        "Mobile LEAD Final Signoff",
        false,
        routingFromCC
      );
    } else if (poly(this.processType)) {
      finalSignOff = new PolyFinalSignoff(
        this.xref,
        updatedSequence,
        "Sign",
        "Mobile POLY Final Signoff",
        false,
        routingFromCC
      );
    }

    finalSignOff &&
      finalSignOff
        .sign()
        .then(() => {
          console.log("Final OQE Signoff Completed.");
          this.setLoadingAction(false);
          this.handleClose();
          this.handleSubmit(this.xref);
        })
        .catch((error) => {
          console.log("Final OQE Signoff Failed.");
          notify("Final OQE Signoff Failed.", ERROR);
          this.setLoadingAction(false);
          this.handleClose();
          this.handleSubmit(this.xref);
        });
  }

  //Step 4
  statusNextJob_DXCS(xref, sequence, routingFromCC, prevRecords) {
    //Since for CC we actually need to set the cpj status and nextJob on the next Sequence number we increment the INT form.
    const nextSequence = parseInt(sequence) + 1;

    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      nextSequence < 10
        ? `0${nextSequence.toString()}`
        : nextSequence.toString();
    let notIssuedRouting = "";

    switch (this.processType) {
      case P1:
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
        break;
      case LEADL6:
        notIssuedRouting = L6_INITIAL;
        break;
    }

    //On a CC from Mobile side we will set the nextJob for NOT ISSUED scenario to appropiate initial process type else set it to routingFromCC.
    const notIssuedOrNewRouting =
      routingFromCC === INITIAL_CPJ_ROUTING ? notIssuedRouting : routingFromCC;

    let cpjStatus = "";
    let nextJob = "";

    if (notIssuedOrNewRouting === "COMPLETE") {
      cpjStatus = "SOLD";
      nextJob = "COMPLM";
    } else if (notIssuedOrNewRouting === "FILE RT FILM PACKS") {
      // in this case, we have preved up to RECORDS REVIEW with RT, we will transition to FILE RT FILM PACKS and set cpj status to SOLD
      cpjStatus = "SOLD";
      nextJob = "RTFILE";
    } else {
      cpjStatus = convertRoutingNameToDesktop(routingFromCC, this.processType);
      nextJob = convertRoutingNameToDesktop(
        notIssuedOrNewRouting,
        this.processType
      );
    }

    const urlAndPayload = getURLAndPayload(
      this.processType,
      xref,
      updatedSequence,
      cpjStatus,
      nextJob
    );

    const url = urlAndPayload.url;
    const payload = urlAndPayload.payload;

    return axios.post(url, payload, CREDS_ERS).then((response) => {
      if (response.data.status.status === "Success") {
        notify(response.data.status.description, SUCCESS, 100000);
        consoleLogReport("Step 4. Set CPJ Status and nextJob", response);

        if (this.prevRecords.length > 0) {
          const payload = {
            xref: xref,
            seq: updatedSequence,
            action: "W", //W action will ONLY update weld procedures
          };

          axios
            .put(`${EBDT_BASE}/rest/cpj/weldproc`, payload, CREDS_ERS)
            .then((res) => {
              if (res.data.status.status === "Success") {
                consoleLogReport(
                  "Step 5. Update Weld Procedures for Cut Chit",
                  response
                );
              } else {
                notify(res.data.status.description, SUCCESS);
              }
            });
        }

        // if the user prev'd everything to the point where we are setting the xref to sold, do the final signoff on the new sequence
        if (cpjStatus === "SOLD") {
          this.finalOQESignoff_DXCS(updatedSequence, routingFromCC);
        } else {
          this.setLoadingAction(false);
          this.handleClose();
          this.handleSubmit(this.xref);
        }

        //this.getKafkaCode()
      } else {
        console.log(response);
        notify(response.data.status.description, ERROR, 20000);
        this.setLoadingAction(false);
        this.handleClose();
        this.handleSubmit(this.xref);
      }
    });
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
      routing: this.routingsArray,
    };
    console.log(JSON.stringify(payloadERS));

    const url = EBDT_BASE + "/rest/cpj/routing";

    axios
      .put(url, payloadERS)
      .then((response) => {
        console.log(response);
        if (response.data.status.status === "Success") {
          //Main ERS Cut Chit execution went through successfully now update  nextJob in ERS
          this.statusNextJob_DXCS(
            this.xref,
            this.seq,
            this.cutChitRouting,
            this.prevRecords
          );

          consoleLogReport(
            "Step 3.  Execute Cut Chit Service ERS Side ",
            response
          );
        } else {
          notify("Error trying to Cut Chit DXC", ERROR);
          this.handleClose();
          this.setLoadingAction(false);
        }
      })
      .catch((error) => {
        displayErrors(error);
        notify(error.toString(), ERROR);
        this.handleClose();
        this.setLoadingAction(false);
      });
  }
}
