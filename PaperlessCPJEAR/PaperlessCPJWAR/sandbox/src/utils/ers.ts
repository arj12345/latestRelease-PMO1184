import {
  DesktopComment,
  DesktopSignature,
  ErsDetails, ErsInfo,
  Info,
  RelatedXref,
  RoutingSignature,
  SignatureWithOQESAndFiller, SignatureWithOQESFillersAndProcessType,
  User
} from '../model';
import {
  COMPLM,
  FINAL_CPJ_ROUTING,
  INITIAL_CPJ_ROUTING,
  P1_FILE_RT_FILM_PACKS, P1_INT_KICK_CORRECTED, P1_INT_LAYER_INSPECTION, P2_FIT, P2_REFIT, POLY_CHECK, POLY_LAYER,
  PROCESS_TYPES,
  RTFILE, WELDINT_OR_FINAL
} from '../constants/Strings';
import {ERSOverallSeqData, GatherAllData, Override} from '../model/internal/Miscellaneous';
import {checkForEditorialOverride} from "./overrides";
import {
  checkForRTPerformed,
  determineFinalVTTransition,
  determineRtKickCorrectedTransition,
  determineRtViewerTransition, isGoodSign
} from "../pages/view-ers-record-page/signatures/utils";
import { AccordionRoutingSignature } from '../model/general/AccordionRouting';
import { isFlexHose } from './processTypeChecks';

export const isNewportNews = (leadTrade: string) => {
  const firstLeadTradeNumber = leadTrade && parseInt(leadTrade.charAt(0));

  //If lead trade starts with number zero then it is a NNS hull
  if (firstLeadTradeNumber === 0) {
    return true;
  }

  return false;
};

export function checkNDTForVT(info: Info) {
  let check = false;
  const ndtFields = [info.fiveXfinal, info.fiveXroot, info.mtfinal, info.mtroot, info.rt, info.ut, info.vtroot];
  const vtFinal = info.vtfinal;
  for (let i = 0; i < ndtFields.length; i++) {
    if (ndtFields[i].trim().length !== 0) {
      check = true;
      break;
    }
  }
  if (vtFinal.trim() !== 'VT') {
    check = true;
  }
  return check;
}

export function checkIC2ForOPTO(ic2: string) {
  let check = false;
  if (ic2 === 'OPTO') {
    check = true;
  }
  return check;
}

function checkIfJointNumberEndsWithE(jointNumber: string) {
  const finalChar = jointNumber.charAt(jointNumber.length - 1);
  if (finalChar.toUpperCase() === 'E') {
    return true;
  } else {
    return false;
  }
}

//if not 1-9 is newport news in lead trade
function checkLeadTrade(leadTrade: string) {
  const firstChar = leadTrade.charAt(0);
  let check = true;
  for (let i = 1; i < 10; i++) {
    if (i.toString() === firstChar) {
      check = false;
      break;
    }
  }
  return check;
}

export const excludedP2Rules = (jointNum: string, leadTrade: string, Info: Info, IC2: string) => {
  let check = false;

  if (checkIfJointNumberEndsWithE(jointNum && jointNum.trim()) || checkLeadTrade(leadTrade) || checkNDTForVT(Info) || checkIC2ForOPTO(IC2)) {
    check = true;
  }

  return check;
};

const shieldingType = (IC2: string) => {
  let check = false;

  if (IC2.startsWith('NSI-855') || IC2.startsWith('NSI855') || IC2.startsWith('NSI 855')) {
    check = true;
  }

  return check;
};

const polyProcessType = (IC1: string) => {
  let check = false;
  if (IC1.startsWith('NSI-854') || IC1.startsWith('NSI854') || IC1.startsWith('NSI 854')) {
    check = true;
  }

  return check;
};

const leadProcessType = (IC1: string) => {
  let check = false;

  if (IC1.startsWith('NSI-834') || IC1.startsWith('NSI834') || IC1.startsWith('NSI 834')) {
    check = true;
  }
  return check;
};

const getLeadType = (secondaryId: string) => {
  let statusLevel = '';

  if (secondaryId) {
    statusLevel = secondaryId.trim().slice(-2);
  }

  switch (statusLevel) {
    case 'F1':
      return 'LEADF1';
    case 'P1':
      return 'LEADP1';
    case 'L3':
      return 'LEADL3';
    case 'C4':
      return 'LEADC4';
    case 'F4':
      return 'LEADF4';
    case 'B4':
      return 'LEADB4';
    case 'L6':
      return 'LEADL6';

    default:
      console.error('Secondary ID Status Level could not be determined.  Return Unknown Type');
      return 'Unknown';
  }
};

export const allLEADTypes = (processType: string) => {
  let correctProcess = false;

  switch (processType) {
    case PROCESS_TYPES.LEAD:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADP1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADL3:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADC4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADB4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADL6:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
};

export default function getProcessType(ersDetails: ErsDetails) {
  let jointType = PROCESS_TYPES.OTHER; //OTHER is currently representative of Structural XREFs.  Anything not considered CPJ (P1, P2), POLY or LEAD.

  const IC1 = ersDetails.Info.ic1?.trim();
  const IC2 = ersDetails.Info.ic2?.trim();

  //PMO-798 - FLEXHOSE - Build XREF type is 904 (Possibly 972?) leadtrade and Install XREF is 321 or 243 (Stage?) leadtrade
  const systemType = ersDetails.Info.systemType?.trim();
  const nqcnon = ersDetails.Info.nqcnon?.trim();
  const leadTrade = ersDetails.Info.leadTrade?.trim();

  // P1 exclusion rules are if hull is Newport News then set to Other.  Opto rules do not apply to P1.  If P1 Nuclear defined by IC1 = 278 then
  // set to Other and treat like Structural
  if (IC1 === PROCESS_TYPES.P1) {
    !isNewportNews(leadTrade) && (jointType = PROCESS_TYPES.P1);
  } else if (IC1 === PROCESS_TYPES.P2 && (checkNDTForVT(ersDetails.Info) || checkIC2ForOPTO(IC2))) {
    //CGOLD-1988  Special cases where IC1 equals P2 but we will treat XREF like P1 Non Nuc with NDT and Opto checks.
    jointType = PROCESS_TYPES.P1;
  }
  //Check and set P2 type XREFS unless exclusion rule applies
  else if (IC1 === PROCESS_TYPES.P2 && !excludedP2Rules(ersDetails.jointNum, leadTrade, ersDetails.Info, IC2)) {
    jointType = PROCESS_TYPES.P2;
  }
  //Shielding XREFS can ethier be POLY or one of 7 LEAD types
  else if (shieldingType(IC2)) {
    //its a sheilding joint. which kind
    IC1 && polyProcessType(IC1) && (jointType = PROCESS_TYPES.POLY);

    IC1 && leadProcessType(IC1) && (jointType = getLeadType(ersDetails.Info.secondaryId));
  }
  else if(systemType === "F" && nqcnon === "O"  && !(leadTrade === "243")){
    jointType = PROCESS_TYPES.FLEXHOSE;
  }
  else if(systemType === "F" && nqcnon === "O"  && (leadTrade === "243")){  
    jointType = PROCESS_TYPES.FLEXHOSEI;
  }

  // console.log(`%cProcess Type is ${jointType}`, 'color: #fff; background: #1e90ff; padding: 4px');
  // alert(`Process Type is ${jointType}`);

  return jointType;
}

export const getOverrideTypesForProcessAndRoutingType = (processType: string, routingType: string) => {
  //Override types. Name is what's displayed in the UI. Value must match
  //value appended to OVERRIDE in the corresponding permission ACTION value.
  //E.g. the Cornerstone override permission's ACTION value is OVERRIDE_CORNERSTONE,
  //so the Cornerstone Override must have value: "CORNERSTONE"

  //Universal override types.
  const overrideTypes = [
    {
      name: 'EDITORIAL',
      value: 'EDITORIAL',
    },
  ];

  //P1-specific override types
  if (processType === PROCESS_TYPES.P1) {
    //For CGOLDM-2100 - New RT Kick Validation Override Needed If Welding Eng Required
    overrideTypes.push({
      name: 'WELDING ENGINEERING',
      value: 'WELDING ENGINEERING',
    });

    // If a user selects "Other" for a cut chit reason, this override is required for them to execute the cut chit
    overrideTypes.push({
      name: 'SUPERINTENDENT',
      value: 'SUPERINTENDENT',
    });

    overrideTypes.push({
      name: 'MIC PART 1',
      value: 'MIC PART 1',
    });

    overrideTypes.push({
      name: 'MIC PART 2',
      value: 'MIC PART 2',
    });

    //Added for CGOLDM-2112. Required to allow a non-standard NDT Procedure
    //to be used for any route step that has an NDT Procedure OQE
    //Disabled for CGOLDM-2183. Customer has stated that this feature
    //is no longer required.
    // overrideTypes.push(
    //   {
    //     name: "SUPERVISOR",
    //     value: "SUPERVISOR"
    //   }
    // );
  }
  // route specific overrides
  // PMO-1184 Drop 3 CGOLDM-2727 cornerstone checks only apply to refit and fit for p1 and p2
  if(routingType === P2_FIT || routingType === P2_REFIT){ //for P1 and P2
    overrideTypes.push({
      name: 'CORNERSTONE',
      value: 'CORNERSTONE',
    });
  }

  return overrideTypes;
};

export function getRelatedXREFsUNSAT(relatedXref: RelatedXref[], ersDetails: ErsDetails | null) {
  const currentXrefLevel = ersDetails?.Info?.secondaryId?.substring(19, 20).trim() || "";

  const unsatXREFs: string[] = []

  relatedXref.map(xref => {

    if (parseInt(xref.level) < parseInt(currentXrefLevel) && xref.status === "U") {
      unsatXREFs.push(xref.xref)
    }
  })

  return unsatXREFs;
}

export function filterComments (ersDetails: ErsDetails, overallSeqData: ERSOverallSeqData[]) {
  const filteredComments: DesktopComment[] = [];
  const desktopComments = ersDetails?.comments || []
  const overallSeqDataSeqs = overallSeqData.map((seqData) => seqData.xrefSeq)

  for (let i = 0; i < desktopComments.length; i++) {
    const commentSequence = desktopComments[i].sequence
    if (!overallSeqDataSeqs.includes(commentSequence)) {
      filteredComments.push(desktopComments[i])
    }
  }

  return filteredComments
}

export function getCurrentRouting(processType: string, overallData: GatherAllData, ersDetails: ErsDetails) {

  if (processType !== PROCESS_TYPES.OTHER) {
    if (ersDetails.nextJob.startsWith(COMPLM)) return FINAL_CPJ_ROUTING;
    if (overallData?.overallData?.length) {
      return overallData?.overallData?.[0]?.currentRouting;
    }
    //PMO-798 - if processType is FLEXHOSE then try to use overallData Table routing name, else use the ERS nextjob routing name, hybrid mode
    else if (isFlexHose(processType)){ 
      if (overallData?.overallData?.length) {
        return overallData?.overallData?.[0]?.currentRouting;
      }
      else{
        // return "NON WELD"
        return ersDetails?.nextJob 
      }
    }
    else{
      return INITIAL_CPJ_ROUTING
    }
  }

  if(!ersDetails?.nextJob?.trim()){
    return INITIAL_CPJ_ROUTING
  }
  return ersDetails?.nextJob;
}

export const getNextRoutingFromPrev = (currentSeqSigs: SignatureWithOQESAndFiller[], allSeqSigs: SignatureWithOQESAndFiller[], lastPrev: SignatureWithOQESFillersAndProcessType, info: ErsInfo, userInfo: User | null, processType: string) => {
  let specialCondition

  if (lastPrev?.signature?.routingType === "RECORDS REVIEW" && processType === "P1") {
    if (checkForRTPerformed(currentSeqSigs)) {
      specialCondition = "RT_YES"
    } else {
      specialCondition = "RT_NO"
    }
  } else if (lastPrev?.signature?.routingType === "RT VIEWER" && processType === "P1" && userInfo) {
    specialCondition = determineRtViewerTransition(currentSeqSigs, userInfo, info)
  } else if (lastPrev?.signature?.routingType === "RT KICK REWORK" && processType === "P1") {

    const oqes = lastPrev.oqesCollection;
    const kickCorrectedTransition = determineRtKickCorrectedTransition(allSeqSigs, [], oqes)
    if(kickCorrectedTransition){
      specialCondition = kickCorrectedTransition.stateTransitionValue
    }
  } else if (lastPrev?.signature?.routingType === "FINAL LAYER VT" && processType === "P1") {

    const oqes = lastPrev.oqesCollection;

    specialCondition = determineFinalVTTransition(currentSeqSigs, allSeqSigs, info, [], oqes)
  }

  return specialCondition
}

export function isLayeredRouting (currentRouting: string) {
  return (currentRouting === WELDINT_OR_FINAL || currentRouting === P1_INT_LAYER_INSPECTION || currentRouting === P1_INT_KICK_CORRECTED || currentRouting === POLY_LAYER || currentRouting === POLY_CHECK)
}

export function checkForBadgeMismatchCorrective(isSuperUser: boolean, pendingSign: SignatureWithOQESAndFiller[], userInfo: User | null, routingType: string, overrides: Override[]): boolean {
  const badge = userInfo?.badge

  //Validate that the current user is the same person by badge as the required corrective signer.
  if (pendingSign?.[0]?.signature.correctiveSignerBadge !== badge && !isSuperUser && !checkForEditorialOverride(badge || "", routingType, overrides)) {
    return true
  }

  return false
}

export function getPreviousSeq(sequence: string) {
  const seqNumber = parseInt(sequence);
  const previousSeq = seqNumber - 1;
  if (previousSeq < 10) {
    return `0${previousSeq}`;
  }
  return `${previousSeq}`
}

export function anyValidSignsCurrentRouting(allRoutingSignatures: RoutingSignature[], selectedRouting: any) {

  // this is for cases like WELD I/F or RTI routings where there are multiple signs on the same routing step.
  if(allRoutingSignatures){
    if(allRoutingSignatures.some((sig) => sig.routingType === selectedRouting.routingType && isGoodSign(sig))){
      return true
    }
  }
  return false
}

//  7/11/24 J.Dugas noted the special TaperInspection Open Scenario
//  There was an intermediate signatures signed on QA/NQC NDT INSPECTION routing where Taper Inspection signature oqe was set to Open.
//  A second signature will need to be signed on the same routing where Taper Inpsection is filled out.  Only this signature should be shown.
export function checkForTaperInspectionOpenState(signatures: AccordionRoutingSignature) {

  if (signatures?.routingType === "QA/NQC NDT INSPECTION"
    && signatures?.additionalInfo === "TAPER INSP"
    && signatures?.signType === "O") {
    return true
  }

  return false
}

//  7/11/24 J.Dugas noted the special TaperInspection Open Scenario
//  7/22/24 Follow-up noted that User Not Found signature should not be shown on Signatures Tab similar to how we did the check for Routings Tab displays.
//  There was an intermediate signatures signed on QA/NQC NDT INSPECTION routing where Taper Inspection signature oqe was set to Open.
//  A second signature will need to be signed on the same routing where Taper Inpsection is filled out.  Only this signature should be shown.
export function checkSigTabForTaperInspectionOpenState(signature: DesktopSignature) {

  if (signature?.badge === ""
    && signature?.additionalInfo === "TAPER INSP"
    && signature?.sigStatus === "O") {
    return true
  }

  return false
}
