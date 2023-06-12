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

const getNotIssuedOrNewRouting = (processType, cutChitRouting) => {

  let notIssuedRouting = "";

  switch (processType) {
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
  const notIssuedOrNewRouting = cutChitRouting === INITIAL_CPJ_ROUTING ? notIssuedRouting : cutChitRouting;

  return notIssuedOrNewRouting;
}

const getUpdatedSequence = (seq) => {

  const nextSequenceI = parseInt(seq) + 1;

  const updatedSeq = nextSequenceI < 10 ? `0${nextSequenceI.toString()}` : nextSequenceI.toString();

  return updatedSeq;
}

const getPartialSignNeeded = (nextJob, processType) => {
  let needed = false;

  if (allCPJ(processType) && !nextJob.startsWith("COMPL") && !nextJob.startsWith("RTFILE")) {
    needed = true
  }
  return needed;
}

const getEBCutServicesNeeded = (currentRouting) => {
  let needed = true;

  if (currentRouting === INITIAL_CPJ_ROUTING) {
    needed = false
  }
  return needed;
}

const DO_NOT_RUN = "Do Not Run";  //Used to indicate that EB Cut service was skipped.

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
    specialConditions,
    validWorkOrderRequired,
    validWorkOrder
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
    this.nextSequence = parseInt(seq) + 1;
    this.updatedSequence = getUpdatedSequence(seq)      //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    this.notIssuedOrNewRouting = getNotIssuedOrNewRouting(processType, cutChitRouting);
    this.partialSignNeeded = getPartialSignNeeded(nextJob, processType);
    this.ebCutServicesNeeded = getEBCutServicesNeeded(currentRouting);
    this.validWorkOrderRequired = validWorkOrderRequired;
    this.validWorkOrder =  validWorkOrder;
    this.closeAndRefresh = true;
  }

  // Called from Review and Submit.  If current Routing is "NOT ISSUED" then there is no need to run CPJ Services
  // Go directly to ERS Cut Chit and set next job.  No need to Partial Sign OQE values since there will be zero CPJ signatures.
  execute() {
    // If needed, attempt to Partial Sign OQE values to the current Sequence of the XREF.
    // DO NOT Attempt this on a Joint that is SOLD and nextJob is either COMPL or COMPLM. Request will fail and give you a 400 bad request.
    // 10/14/21 updated for POLY - DO NOT Attempt this on a POLY XREF.  Partial Sign to ERS is not needed for POLY
    // 11/1/21 updated for P1 - Do not attempt a partial if nextJob is RTFILE, the xref is already SOLD at this point.
    if (this.partialSignNeeded) {
      this.runWithPartialSign();
    } else {
      this.runCutServices();
    }
  }

  executeCPJCutChit() {

    if (!this.ebCutServicesNeeded) { //If EB Cut Service is not needed show message and return
      console.log("4." + DO_NOT_RUN + " EB Cut Service");
      // notify("4." + DO_NOT_RUN + " EB Cut Service");
      return DO_NOT_RUN;
    }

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
    return axios.post(`${MOBILE_ERS_BASE}/cutChit`, payloadCPJ, CREDS_LOCAL).then(response => {
      if (!response.data.success) {
        throw new Error(response.data.success);
      }
      else {
        console.log("4. EB Cut Services ran successfully", response)
        // notify("3. EB Cut Services ran successfully")
      }
    }).catch(error => {
      throw new Error(error);
    })
  }

  runWithPartialSign() {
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
        console.log("Partial Cut Chit OQE Signoff Completed.");
        // DXC OQEs were added as part of partial signoff for current routing.  Now do DXC side Cut Chit to depropgress joint.
        this.runCutServices();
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

  runCutDXCService = () => {
    const payloadERS = {
      xref: this.xref,
      seq: this.seq,
      dialog_work_order: this.validWorkOrder.current,
      event_code: "CC",
      cause_code: this.cause_code, //Deficiency
      reason_code: this.reason_code, //Process
      reason_and_cause: this.reason_and_cause,
      change_reason: this.change_reason,
      routing: this.routingsArray,
    };

    return axios.put(`${EBDT_BASE}/rest/cpj/routing`, payloadERS).then(response => {
      if (response.data.status.status !== "Success") {

        //CGOLDM-2292 Catch the CSWA or Closed WO error and reopen dialog and ask user for required valid WO
        this.validWorkOrderRequired.current = true;

        this.closeAndRefresh = false

        throw new Error(response.data.status.description);
      }
      else {
        console.log("1. DXC Cut Service ran Successfully")
        // notify("1. DXC Cut Service ran Successfully")
      }
    }).catch(error => {
      throw new Error(error);
    })
  }

  runNextJobCPJStatusDXCService = () => {

    let cpjStatus = "";
    let nextJob = "";
    if (this.notIssuedOrNewRouting === "COMPLETE") {
      cpjStatus = "SOLD";
      nextJob = "COMPLM";
    } else if (this.notIssuedOrNewRouting === "FILE RT FILM PACKS") {
      // in this case, we have preved up to RECORDS REVIEW with RT, we will transition to FILE RT FILM PACKS and set cpj status to SOLD
      cpjStatus = "SOLD";
      nextJob = "RTFILE";
    } else {
      cpjStatus = convertRoutingNameToDesktop(this.cutChitRouting, this.processType);
      nextJob = convertRoutingNameToDesktop(
        this.notIssuedOrNewRouting,
        this.processType
      );
    }
    const urlAndPayload = getURLAndPayload(
      this.processType,
      this.xref,
      this.updatedSequence,
      cpjStatus,
      nextJob
    );

    const url1 = urlAndPayload.url;
    const payload1 = urlAndPayload.payload;

    return axios.post(url1, payload1, CREDS_ERS).then(response => {
      if (response.data.status.status !== "Success") {
        throw new Error(response.data.status.description);
      }
      else {
        console.log("2. NextJob CPJStatus Service ran Successfully")
        // notify("2. NextJob CPJStatus Service ran Successfully")
      }
    }).catch(error => {
      throw new Error(error);
    })
  }

  runUpdateWeldProcedures = () => {

    //Only run the update Weld Procedures if there are Prev'd records and XREF not preved up to COMPLETE else 622 error will occur on the service call.
    if (this.prevRecords.length > 0 && this.notIssuedOrNewRouting !== "COMPLETE" && this.notIssuedOrNewRouting !== "FILE RT FILM PACKS") {
      const payload = {
        xref: this.xref,
        seq: this.updatedSequence,
        action: "W", //W action will ONLY update weld procedures
      };

      return axios.put(`${EBDT_BASE}/rest/cpj/weldproc`, payload, CREDS_ERS)
        .then((response) => {
          if (response.data.status.status !== "Success") {
            throw new Error(response.data.status.description);
          }
          else {
            console.log("3. Update Weld Procedures for Cut Chit", response)
            // notify("3. Update Weld Procedures for Cut Chit")
          }

        }).catch(error => {
          throw new Error(error);
        })
    }
    else {
      console.log("3. Update Weld Procedures Skipped.  1. No Prev'd records or 2. Everything Prev'd up to COMPLETE of new sequence.");
      return;
    }
  }


  async runCutServices() {
    try {
      //DXC Cut Service 
      await this.runCutDXCService();

      //DXC Set nextJob and CPJStatus Service
      await this.runNextJobCPJStatusDXCService();

      //DXC Update Weld Procedures if Prev'ing signatures
      await this.runUpdateWeldProcedures();

      //EB CPJ Cut Service
      await this.executeCPJCutChit();

      // if the user prev'd everything to the point where we are setting the xref to sold, do the final signoff on the new sequence
      if (this.notIssuedOrNewRouting === "COMPLETE" || this.notIssuedOrNewRouting === "FILE RT FILM PACKS") {
        this.finalOQESignoff_DXCS(this.updatedSequence, this.cutChitRouting);
      }

      this.closeAndRefresh = true;

      notify(this.xref + " successfully cut to sequence " + this.updatedSequence, SUCCESS);
    }
    catch (thrownErrors) {
      console.log(thrownErrors.message);
      notify(thrownErrors.message, ERROR);
    }
    finally {
      this.setLoadingAction(false);
      if(this.closeAndRefresh){
        this.handleClose();
        this.handleSubmit(this.xref);
      }
    }
  }
}
