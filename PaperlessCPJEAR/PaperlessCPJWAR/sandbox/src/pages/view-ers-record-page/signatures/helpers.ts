import { truncate } from 'fs';
import {
  ALL_SIGN_TYPES, BURN_JS_RTI_B4, CAULK_JS_RTI_C4,
  CAULK_JS_VT_INSP_F4,
  KICK_IDENTIFIER,
  KICK_ONLY,
  NOT_RT,
  NQCE,
  NQCI,
  P1_FIT,
  P1_RT_KICK_CORRECTED,
  P1_RT_VIEWER, P2_FINAL_LAYER_VT,
  P2_FIT, P2_TACK, P2_WELD_ROOT_LAYER,
  PIP_TRADE_RTI_P1,
  PROCESS_TYPES,
  RT,
  RT4042,
  WELDINT_OR_FINAL
} from '../../../constants/Strings';
import {
  ErsInfo,
  LeadInstallRequirements,
  RelatedXref,
  RoutingTypeOqe,
  SignaturesOQES,
  SignatureWithOQESAndFiller, ValidateMultipleSignersResponse
} from '../../../model';
import { allLEADTypes } from '../../../utils/ers';
import {
  determineSpecialLeadL6Scenario,
  isGoodSign,
  isSuperUser,
  isToHideForNQCEorNQCI,
  SpecialConditionsP1Type
} from './utils';
import {CollectionType, MapCollection, P1FillerType} from "../../../model/ers/Ers";
import {DEFAULT_FILLERS_COLLECTION_STATE} from "../../../constants/Defaults";
import { isFlexHose } from '../../../utils/processTypeChecks';

// RT Conditions – this is what makes something require RT.  Case 4 and 5 can only be partially derived here since it also requires OQE answers
// Case 1:  RT = R and Opto Joint
// Case 2: RT = R and (RT Degrees 360 or 100)   100 is used in P1 N
// Case 3: RT=R and  RT Degrees=60 and (Note 4042 not invoked)
// Case 4: RT=R and RT Degrees=60 and Note 4042 is invoked and (VT Inspector entered ID is not accessible for PT)
// Case 5 Same as Case 4 except the VT Inspector PT is an OQE tied into FINAL PT/MT routing instead of FINAL LAYER VT routing + oqe

export const getRTType = ({ rtNdt, jointNum, rtdeg, ic2, jsiRemarks1, jsiRemarks2, jsiRemarks3 }: ErsInfo): string => {
  let rtType = NOT_RT;

  const rt = rtNdt;
  const jointNumber = jointNum?.trim();
  const finalJointNumChar = jointNumber.charAt(jointNumber.length - 1);
  const rtDegrees = rtdeg?.trim();
  const ic2Trimmed = ic2?.trim(); //Used to check for OPTO type
  const allJSIRemarks = jsiRemarks1 + jsiRemarks2 + jsiRemarks3;

  if (rt === 'R') {
    //First level check for all RT conditions

    if (ic2Trimmed === 'OPTO' || finalJointNumChar.toUpperCase() === 'E') {
      //Case 1
      rtType = RT;
    } else if (rtDegrees === '360' || rtDegrees === '100') {
      //Case 2
      rtType = RT;
    } else if ((rtDegrees === '60' || rtDegrees === '060') && !allJSIRemarks.includes('4042')) {
      //Case 3
      rtType = RT;
    } else if ((rtDegrees === '60' || rtDegrees === '060') && allJSIRemarks.includes('4042')) {
      //Case 4 and 5
      rtType = RT4042;
    }
  }

  return rtType;
};

export const gtaUsedOnAllLayers = (cpjSignatures: SignatureWithOQESAndFiller[]) => {
  let gtaUsedOnAll = true;

  const goodWeldIFSignatures = cpjSignatures.filter(
    (s) => s.signature.routingType === WELDINT_OR_FINAL && isGoodSign(s.signature)
  );

  let sig;

  for (sig of goodWeldIFSignatures) {
    let nonGtaFound = false;
    const oqes = sig.oqesCollection;
    let oqe;
    for (oqe of oqes) {
      if (oqe?.name === 'WELD_PROCESS') {
        // if we find a non gta value on a weld process for a weld int of final sign, set the flag to true
        if (oqe.value && !oqe.value.toUpperCase().includes('GTA')) {
          // set it to UpperCase because .includes is case sensitive
          nonGtaFound = true;
          break;
        }
      }
    }
    if (nonGtaFound) {
      gtaUsedOnAll = false;
      break;
    }
  }

  return gtaUsedOnAll;
};

export const enablePtOqe = (cpjSignatures: SignatureWithOQESAndFiller[], specialConditions: SpecialConditionsP1Type) => {
  let determine60Degree = false;
  //let determineRepairWelding = false
  let determineGtaUsed = false;

  if (specialConditions.getRTType() === 'NOTRT') {
    return false;
  } else {
    determineGtaUsed = true;
  }

  if (determineGtaUsed) {
    //DETERMINE: Is GTA Used for all layers? (Check to see if the ‘Procedure’ on the Technique Sheets selected for ALL welding
    //done prior to this point contains ‘GTA’. If Yes for all layers, then Yes to this question.)
    //console.log("DETERMINING IF GTA USED ON ALL LAYERS")
    if (gtaUsedOnAllLayers(cpjSignatures)) {
      //console.log("GTA USED ALL LAYERS YES")
      //if Y: is note 4016 invoked?
      if (specialConditions.note4016()) {
        //console.log("NOTE 4016 YES")
        //if Y: is this opto joint?
        if (specialConditions.opto()) {
          //if Y: Determine 60 degree RT ID
          //console.log("OPTO YES")
          determine60Degree = true;
        } else {
          //console.log("OPTO NO")
          // Nothing else is required, a Sign will close/sat this record completly
          return false;
        }
      } else {
        //if N: Determine 60 degree RT ID
        //console.log("NOTE 4016 NO")
        determine60Degree = true;
      }
    } else {
      //if N: Determine 60 degree RT ID
      //console.log("GTA USED ALL LAYERS NO")
      determine60Degree = true;
    }
  }

  if (determine60Degree) {
    //console.log("DETERMINING IF 60 DEGREE/NOTE 4042")
    // if it is 60 degree rt
    if (specialConditions.getRTType() === 'RT4042') {
      //if(specialConditions.note4042()){ changed 12/21/22 to check on RT Type to be more specific than just note 4042. This checks on Rt, Rt Deg, and Jsi remarks
      //console.log("60 DEGREE/NOTE 4042 YES")
      return true;
    } else {
      return false;
    }
  }

  return false;
};

export function validKickOQE(oqe: RoutingTypeOqe) {
  let valid = false;

  const oqeID = oqe && oqe.oqe;
  const oqeDisplayType2 = oqe && oqe.displayType2;

  if (oqeID.startsWith(KICK_IDENTIFIER)) {
    valid = true;
  } else if (oqeDisplayType2) {
    if (oqeDisplayType2 === KICK_ONLY || oqeDisplayType2 === ALL_SIGN_TYPES) {
      valid = true;
    }
  }

  return valid;
}

export function oqeIsChildOfCollection(oqe: RoutingTypeOqe, disableCollections?:boolean) {
  let validation = false;

  let collectionParent;

  const ar = oqe.additionalRequirements;

  if (ar) {
    let json = JSON.parse(ar);
    json.collectionParent && (collectionParent = json.collectionParent);

    //If a collection Parent was found in additional req. field
    collectionParent && (validation = true);
  }
  if(validation){
    if(disableCollections){
      return true
    }else{
      return false
    }
  }

  return validation;
}

export function validSignOQE(oqe: RoutingTypeOqe) {
  let valid = false;

  const oqeID = oqe && oqe.oqe;
  const oqeDisplayType2 = oqe && oqe.displayType2;

  //  displayType2 can be null which signifies a valid non KICK oqe
  //  displayType2 can also be combination of SIGN_PARTIAL_KICK signifying valid OQE on each of the sign types or all types.
  //  Any oqes that startswith KICKREASON is always associated only with Kick Signs.
  if (!oqeID.startsWith(KICK_IDENTIFIER) && !(oqeDisplayType2 && oqeDisplayType2.includes(KICK_ONLY))) {
    valid = true;
  }
  return valid;
}

export function getFinalDispKickedRtViewer(cpjSignatures: SignatureWithOQESAndFiller[]) {
  let finalDispOqeValue = '';

  const validRTViewerSigns = cpjSignatures.filter((s) => s.signature.routingType === P1_RT_VIEWER && s.signature.signType === 'K');

  const oqes = validRTViewerSigns && validRTViewerSigns.length > 0 && validRTViewerSigns[validRTViewerSigns.length - 1].oqesCollection;

  let finalDispOqe;

  if (oqes) {
    finalDispOqe = oqes.filter((oqe) => oqe.name.includes('FINAL_DISPOSITION'));
  }

  if (finalDispOqe && finalDispOqe[0]) {
    finalDispOqeValue = finalDispOqe[0].value;
  }

  return finalDispOqeValue;
}

export function hideBasedOnFinalDispAndOqes(oqe: RoutingTypeOqe, currentRouting: string, cpjSignatures: SignatureWithOQESAndFiller[], rtKickCorrectedOqes: Map<string, string>) {
  let hideMe = true;

  if (currentRouting === P1_RT_KICK_CORRECTED) {
    const finalDispOqeValue = getFinalDispKickedRtViewer(cpjSignatures);

    if (finalDispOqeValue) {
      if (finalDispOqeValue === 'B') {
        if (oqe.oqe === 'BASE_MAT_INDICATION_NOT_FOUND') {
          hideMe = false;
        } else if (oqe.oqe === 'BASE_MAT_INDICATION_WZ' || oqe.oqe === 'ALLOWABLE_INDICATION_SAT' || oqe.oqe === 'DEPTH_OF_EXCAVATION_DISP_B' || oqe.oqe === 'REPAIR_WELDING_REQ_DISP_B') {
          if (rtKickCorrectedOqes.get('BASE_MAT_INDICATION_NOT_FOUND') === 'YES') {
            hideMe = false;
          }
        }
      } else if (finalDispOqeValue === 'R' || finalDispOqeValue === 'V') {
        if (oqe.oqe === 'WELDING_ENGINEERING_REQUIRED' || oqe.oqe === 'BLEND_REQUIRED' || oqe.oqe === 'BLEND_COMPLETE') {
          hideMe = false;
        } else if (oqe.oqe === 'REMOVE_INDICATIONS' || oqe.oqe === 'DEPTH_OF_EXCAVATION' || oqe.oqe === 'REPAIR_WELDING_REQ' || oqe.oqe === 'ADDT_WELDING_REQ') {
          if (rtKickCorrectedOqes.get('BLEND_REQUIRED') === 'NO') {
            hideMe = false;
          }
        }
      }
    }
  } else {
    hideMe = false;
  }

  return hideMe;
}

// function for P1 FIT routing, hide Part 1 or Part 2 Mic and associated oqes based on material level 1 and material level 2 values
export function hideBasedOnMatLevel(oqe: RoutingTypeOqe, currentRouting: string, materialLevel1: string, materialLevel2: string) {
  let hideMe = true;

  // if material level 1 = 1, show the part 1 oqes, if material level 2 = 1, show the part 2 oqes
  if (currentRouting === P1_FIT && (oqe.oqe === 'PART_1_MIC' || oqe.oqe === 'PART_1_RMR_NUM' || oqe.oqe === 'PART_1_NOT_RECORDED_MQS')) {
    if (materialLevel1 && materialLevel1 == '1') {
      hideMe = false;
    }
  } else if (currentRouting === P1_FIT && (oqe.oqe === 'PART_2_MIC' || oqe.oqe === 'PART_2_RMR_NUM' || oqe.oqe === 'PART_2_NOT_RECORDED_MQS')) {
    if (materialLevel2 && materialLevel2 == '1') {
      hideMe = false;
    }
  } else {
    hideMe = false;
  }

  return hideMe;
}

// use this to check if there are any signs yet on the layer.. if there are none, then we need to apply the logic to hide or show oqe based on welder count being 1
export function checkForExistingSignsOnLayer(signatures: SignatureWithOQESAndFiller[], currentLayer: string) {
  let doSignaturesExistForLayer = false;

  // need to filter down signatures to be just S, P and kicked = null
  const weldIntOrFinalLayerSignatures = signatures.filter(
    (sig) =>
      sig.signature.routingType === WELDINT_OR_FINAL &&
      sig.signature.subRoute === parseInt(currentLayer) &&
        isGoodSign(sig.signature)
  );
  //console.log('WELD INT OR FINAL SIGNS LENGTH = ' + weldIntOrFinalLayerSignatures.length);

  if (weldIntOrFinalLayerSignatures && weldIntOrFinalLayerSignatures.length > 0) {
    doSignaturesExistForLayer = true;
  }

  return doSignaturesExistForLayer;
}

export const determineFinalSignForLayer = (signatures: SignatureWithOQESAndFiller[], currentLayer: string) => {
  let isFinalSignForLayer = false;
  let signsForCurrentLayer = 0;
  let weldCount = '';
  //let welderCountMatches = true

  // loop through the signatures, and find (for the current layer) how many are valid signs
  let sig;

  // need to filter down signatures to be just S, P and kicked = null
  const weldIntOrFinalLayerSignatures = signatures.filter(
    (sig) => sig.signature.subRoute === parseInt(currentLayer) && isGoodSign(sig.signature)
  );

  for (sig of weldIntOrFinalLayerSignatures) {
    let layer = '';
    // check the welder count in the oqes, and based on that determine if we can show the final sign for layer oqe

    if (sig.oqesCollection) {
      let oqe;
      for (oqe of sig.oqesCollection) {
        if (oqe.collectionName === WELDINT_OR_FINAL) {
          if (oqe.name === 'WELD_LAYER') {
            layer = oqe.value;
          } else if (oqe.name === 'WELDER_COUNT') {
            weldCount = oqe.value;
          }
        }
      }
    }

    if (layer && layer === currentLayer) {
      signsForCurrentLayer++;
    }
  }

  // if welder count is 3, and there are 2 valid signs for this layer, then we can show the final sign for layer oqe
  if (signsForCurrentLayer === parseInt(weldCount) - 1) {
    isFinalSignForLayer = true;
  }

  return isFinalSignForLayer;
};

export const hideFinalLayer = (
  oqe: RoutingTypeOqe,
  currentRouting: string,
  signatures: SignatureWithOQESAndFiller[],
  currentLayer: string,
  currentWeldCountValue: string,
  intInspectionValue: string
) => {
  let hideMe = true;

  //console.log(currentWeldCountValue, 'currentWeldCountValue', currentLayer);
  if (currentRouting === WELDINT_OR_FINAL && oqe.oqe === 'FINAL_LAYER') {
    if (checkForExistingSignsOnLayer(signatures, currentLayer)) {
      if (determineFinalSignForLayer(signatures, currentLayer)) {
        hideMe = false;
      }
    }
    // if there are no signs yet for this layer, only show this oqe if weld count is 1
    else if (currentWeldCountValue === '1') {
      hideMe = false;
    }
  } else if (currentRouting === WELDINT_OR_FINAL && oqe.oqe === 'INT_INSPECTION') {
    if (intInspectionValue) {
      //console.log('FOUND INT INSPECTION VALUE TRUE');
      if (checkForExistingSignsOnLayer(signatures, currentLayer)) {
        if (determineFinalSignForLayer(signatures, currentLayer)) {
          hideMe = false;
        }
      }
      // if there are no signs yet for this layer, only show this oqe if weld count is 1
      else if (currentWeldCountValue === '1') {
        hideMe = false;
      }
    }
  } else {
    hideMe = false;
  }

  return hideMe;
};

// const SPECIAL_BUDDY_CHECK_LEADTRADE = "904";

//CGOLDM-2003  If leadTrade 904 for certain scenario we auto transition and open up Buddy Check Routing.
//Function below will be used for disabling/hiding buddy check oqe question on POST TACK INSP routings

//3/3/23 Requirements changed to rules on LT904 to now hiding for all P1 NN cases except for when FIT sign OQEs are QP location and SHOP JOINT
export const hideBuddyCheckOQE = (oqe: RoutingTypeOqe, cpjSignatures: SignatureWithOQESAndFiller[]) => {
  let hide = false;
  if (oqe.oqe === 'BUDDY_CHECK_REQUIRED') {
    try {
      const fitSignature = cpjSignatures.filter((s) => s.signature.routingType === P1_FIT && isGoodSign(s.signature));

      const locationRecord = fitSignature[0] && fitSignature[0].oqesCollection.filter((f) => f.name === 'LOCATION');
      const locationValue = locationRecord && locationRecord[0].value;
      const shipOrShopRecord = fitSignature[0] && fitSignature[0].oqesCollection.filter((f) => f.name === 'SHIP_SHOP');
      const shipOrShopValue = shipOrShopRecord && shipOrShopRecord[0].value;

      //PMO-1184 Drop 3 this was changed to only check on QP and not SHOP JOINT
      if (locationValue !== 'QP') { // || shipOrShopValue !== 'SHOP JOINT'
        hide = true;
      }
    } catch (e) {
      console.error(e);
    }
  }

  return hide;
};

//PMO-1184 Drop 3 CGOLDM-2749 The oqe to enter the removed plug serial number should only show up if plug_installed oqe from fit was answered "YES"
export const hideCleanlinessPlugGradeA = (oqe: RoutingTypeOqe, cpjSignatures: SignatureWithOQESAndFiller[]) =>{
  let hideMe = false;
  if(oqe.oqe === 'REM_PLUG_SERIAL_NUMBER'){
    try {
      const fitSignature = cpjSignatures.filter((s) => s.signature.routingType === P1_FIT && isGoodSign(s.signature));

      const plugOqe = fitSignature[0] && fitSignature[0].oqesCollection.filter((f) => f.name === 'PLUG_INSTALLED');
      const oqeValue = plugOqe && plugOqe[0].value;

      if (oqeValue === 'NO') {
        hideMe = true;
      }
    } catch (e) {
      console.error(e);
    }
  }

  return hideMe
}

//"Actual Wall Thickness" field (as referred to in item 93, should only be visible if the 'Thickness 2/Wall Dmt' = 0 OR Blank
//                label="Thickness 2/ Wall Dmt"
//                {infoCPJDetails.thickness2}
export const hideOQEs = (oqe: RoutingTypeOqe, ersInfo: ErsInfo, cpjSignatures?: SignatureWithOQESAndFiller[]) => {
  let hideMe = false;

  if ((oqe.processType === PROCESS_TYPES.P1 || oqe.processType === PROCESS_TYPES.P2) && (oqe.routingType === P1_FIT || oqe.routingType === P2_FIT)) {
    if (oqe.oqe === 'ACTUAL_WALL_THICK') {
      //Always hide unless wall thickness is 0 or blank
      hideMe = true;

      const wallThickness = ersInfo.thickness2;

      if ((!wallThickness || parseFloat(wallThickness) === 0 || wallThickness === '') && ersInfo.jointType === 'WB') {
        hideMe = false;
      } else {
        //console.log(`FIT - ACTUAL_WALL_THICK oqe has been hidden/disabled`);
      }
    } else if ((oqe.oqe === 'ACTUAL_DIMENSION' || oqe.oqe === 'T_DIMENSION') && ersInfo.jointType !== 'WS') {
      hideMe = true;
      //console.log(`FIT - ACTUAL_DIMENSION oqe has been hidden/disabled`);
    }
  }
  //PMO-1184 Drop 3 pre heat 2 and temp 2 only appear and are required when the “JI material type 1” and “JI material type 2” do not equal each other indicating a bimetallic weld.
  if((oqe.processType === PROCESS_TYPES.P1 || oqe.processType === PROCESS_TYPES.P2) && (oqe.routingType === P2_TACK || oqe.routingType === WELDINT_OR_FINAL || oqe.routingType === P2_WELD_ROOT_LAYER)){
    if (oqe.oqe === 'PRE_HEAT_2' || oqe.oqe === 'INTERPASS_2') {
      if(ersInfo.matlType1 && ersInfo.matlType2 && (ersInfo.matlType1 == ersInfo.matlType2)){
        hideMe = true;
      }
    }
  }
  if((oqe.processType === PROCESS_TYPES.P1 || oqe.processType === PROCESS_TYPES.P2) && (oqe.routingType === P2_FINAL_LAYER_VT)) {
    if(oqe.oqe === "VALVE_INTERNALS_REINSTALLED"){
      hideMe = checkFitForValveInternals(cpjSignatures)
    }
  }
  return hideMe;
};

function checkFitForValveInternals(cpjSignatures: SignatureWithOQESAndFiller[] | undefined){
  let hideMe = false

  if(cpjSignatures){
    const fitSignature = cpjSignatures.filter((s) => s.signature.routingType === P1_FIT && isGoodSign(s.signature));

    const valveInternalsOqe = fitSignature[0] && fitSignature[0].oqesCollection.filter((f) => f.name === 'VALVE_INTERNALS_REMOVED');
    const oqeValue = valveInternalsOqe && valveInternalsOqe[0].value;

    if (oqeValue === 'NO' || oqeValue === "N/A") {
      hideMe = true;
    }
  }

  return hideMe
}

function determineOqesToHideFromType(polyFirstLayer: string, currentRouting: string) {
  if (currentRouting === NQCI) {
    if (polyFirstLayer === 'HDPE' || polyFirstLayer === 'V') {
      return ['RIGID_BOARD_INSTALLED', 'PANEL_SURVEILLANCE_PERFORMED'];
    } else if (polyFirstLayer === 'BEAD') {
      return ['BACKING_BAR_INSTALLED', 'LAST_LAYER_CHAMFERED'];
    }
  } else if (currentRouting === NQCE) {
    if (polyFirstLayer === 'HDPE' || polyFirstLayer === 'V') {
      return ['VERIFIED_BEAD_TOTAL_THK'];
    } else if (polyFirstLayer === 'BEAD') {
      return ['VERIFIED_HDPE_TOTAL_THK', 'VERIFIED_PPC_TOTAL_THK'];
    }
  }
}

export function determineOqesToHideFromDesignData(leadInstallReqObj: LeadInstallRequirements) {
  const exclusionValue = leadInstallReqObj?.leadInstallReq?.exclusionInspPanelSide;

  if (!exclusionValue) {
    return ['IPV_INSP_SAT'];
  }
}

export function getHideOqeList(processType: string, isJointButtWeld: boolean, currentRouting: string, polyFirstLayer?: string, leadInstallReqObj?: LeadInstallRequirements): string[] {
  if (processType === PROCESS_TYPES.P1) {
    if (!isJointButtWeld) return ['INSERT_MIC', 'INSERT_MATERIAL_TYPE', 'INSERT_SIZE', 'RMR_NUM', 'NOT_RECORDED_MQS', 'CONS_INS_COMPATIBLE'];
  }
  if (processType === PROCESS_TYPES.P2) {
    // if it is not a butt weld then hide these oqes
    if (!isJointButtWeld) return ['INSERT_MIC', 'INSERT_MATERIAL_TYPE', 'INSERT_SIZE'];
  }

  if (processType === PROCESS_TYPES.POLY || allLEADTypes(processType)) {
    // this logic has been moved to isToHideForNQCEorNQCI function
    // if (currentRouting === NQCI || currentRouting === NQCE) {
    //   if (polyFirstLayer) determineOqesToHideFromType(polyFirstLayer, currentRouting);
    // }
    if (processType === PROCESS_TYPES.LEADF4 && currentRouting === CAULK_JS_VT_INSP_F4) {

      if (leadInstallReqObj) {
        return determineOqesToHideFromDesignData(leadInstallReqObj) || [];
      }
    }
  }
  return [];
}

export function getChildsParent(additionalRequirements: string | null) {
  let collectionParent: string = '';

  if (additionalRequirements) {
    let json = JSON.parse(additionalRequirements);
    json.collectionParent && (collectionParent = json.collectionParent);
  }
  return collectionParent;
}

export function verifyValidOQE(
  signatureType: string,
  oqe: RoutingTypeOqe,
  currentRouting: string,
  cpjSignatures: SignatureWithOQESAndFiller[],
  rtKickCorrectedOqeValues: Map<string, string>,
  ersInfo: ErsInfo,
  currentLayer: string,
  currentWeldCountValue: string,
  isJointButtWeld: boolean,
  processType: string,
  polyFirstLayer?: string,
  leadInstallReqObj?: LeadInstallRequirements,
  disableCollections?:boolean,
  relatedXrefs?: RelatedXref[],
  userBadge?: string,
  isSuper?: boolean,
  multipleSignersData?: ValidateMultipleSignersResponse | null
): boolean {
  const hideOQEsList: string[] = getHideOqeList(processType, isJointButtWeld, currentRouting, polyFirstLayer, leadInstallReqObj);
  if (signatureType === 'Kick') {
    if (validKickOQE(oqe) && !oqeIsChildOfCollection(oqe)) {
      //console.log(signatureType, 'signatureType');
      return true;
    }
  }
  //Regular Sign or Partial do not show any Kick OQEs

  if (processType === PROCESS_TYPES.P1) {
    if (
      signatureType !== 'Kick' &&
      !oqeIsChildOfCollection(oqe, disableCollections) &&
      validSignOQE(oqe) &&
      !hideBasedOnFinalDispAndOqes(oqe, currentRouting, cpjSignatures, rtKickCorrectedOqeValues) &&
      !hideBasedOnMatLevel(oqe, currentRouting, ersInfo.matlLevel1, ersInfo.matlLevel2) &&
      //!hideFinalLayer(oqe, currentRouting, cpjSignatures, currentLayer, currentWeldCountValue, ersInfo.intermediate) && //PMO-1184 Drop 3 we will now always be showing the final layer question
      !hideBuddyCheckOQE(oqe, cpjSignatures) &&
      !hideOQEs(oqe, ersInfo, cpjSignatures) &&
      !hideCleanlinessPlugGradeA(oqe, cpjSignatures) &&
      ((!isJointButtWeld && !hideOQEsList.includes(oqe.oqe)) || isJointButtWeld)
    ) {
      return true;
    }
  }

  if (processType === PROCESS_TYPES.P2) {
    if (
      signatureType !== 'Kick' &&
      validSignOQE(oqe) &&
      //!hideFinalLayer(oqe, currentRouting, cpjSignatures, currentLayer, currentWeldCountValue, '') && //PMO-1184 Drop 3 we will now always be showing the final layer question
      !oqe.oqe.startsWith(KICK_IDENTIFIER) &&
      !hideOQEs(oqe, ersInfo, cpjSignatures) &&
      !hideBuddyCheckOQE(oqe, cpjSignatures) &&
      !hideCleanlinessPlugGradeA(oqe, cpjSignatures) &&
      ((!isJointButtWeld && !hideOQEsList.includes(oqe.oqe)) || isJointButtWeld)
    ) {
      return true;
    }
  }

  if (processType === PROCESS_TYPES.POLY) {
    return signatureType !== 'Kick' && !oqe.oqe.startsWith(KICK_IDENTIFIER) && !hideOQEs(oqe, ersInfo, cpjSignatures) && !hideOQEsList.includes(oqe.oqe) && !isToHideForNQCEorNQCI(cpjSignatures, currentRouting, oqe);
  }

  if(allLEADTypes(processType)){
    return signatureType !== 'Kick' && !oqe.oqe.startsWith(KICK_IDENTIFIER) && !hideOQEs(oqe, ersInfo, cpjSignatures) && !hideOQEsList.includes(oqe.oqe) && !hideSpecialLeadCase(relatedXrefs || [], oqe) && !hideForRTISuper(oqe, currentRouting, userBadge || "", isSuper, multipleSignersData);
  }

  //PMO-798 - Flexhose 
  if (isFlexHose(processType)) {
    if (
      signatureType !== 'Kick' &&
      !oqe.oqe.startsWith(KICK_IDENTIFIER)
    ) {
      return true;
    }
  }

  return false;
}

export function hideForRTISuper (oqe: RoutingTypeOqe, currentRouting: string, userBadge:string, isSuper?: boolean, multipleSignersData?: ValidateMultipleSignersResponse | null){

  let hide = false;

  if(currentRouting === PIP_TRADE_RTI_P1 || currentRouting === CAULK_JS_RTI_C4 || currentRouting === BURN_JS_RTI_B4){

    if(oqe.oqe === "BADGE_SIGNING_FOR"){
      if((isSuper !== undefined && multipleSignersData !== undefined) && ((!isSuper) || (isSuper && multipleSignersData?.badges.includes(userBadge)))){
        hide = true
      }
    }
  }

  return hide
}


export function getCollectionMembers(additionalRequirements: string | null) {
  let collectionMembers: string[] = [];

  if (additionalRequirements) {
    let json = JSON.parse(additionalRequirements);
    if (json.collectionMembers) {
      collectionMembers = json.collectionMembers as string[];
    }
  }

  return collectionMembers;
}

export function getCollectionType(additionalRequirements: string | null): string {
  let collectionType = '';

  if (additionalRequirements) {
    let json = JSON.parse(additionalRequirements);
    if (json.collectionType) {
      collectionType = json.collectionType;
    }
  }

  return collectionType;
}

//get collection type title
export function getCollectionTitle(collectionName: string, collectionCount: string, jointName: string) {
  let collectionTitle = '';

  if (collectionName === "RT_STATIONS_COLLECTION") {
    collectionTitle = 'Station ' + collectionCount;
  }
  else if(collectionName === "SHT_LAND_VT_COLLECTION" || collectionName === "SHEET_FAB_VT_INSP_COLLECTION"){
    collectionTitle = 'Layer ' + collectionCount;
  }
  else if(collectionName === "FINAL_DMG_VT_COLLECTION"){
    collectionTitle = jointName;
  }
  else if(collectionName === "FILLERS_COLLECTION"){
    collectionTitle = 'Filler ' + collectionCount;
  }

  return collectionTitle;
}

// R/B (Y/N) – (only applicable for C4 from secondary id) only for retainer bar  R/B
// <.03 Gap (Y/N)  (only applicable for C4 from secondary id)  = GAP
// Fit Gap (Y/N) (only applicable for F4 from secondary id) = FIT_GAP
// Requirements updated 4/25/22 for special F4 scenario
// CGOLDM-1969.  Special Scenario for F4 Joint hide/show enable/disabling features
// 2. For Final Damage VT Inspection step of an L6 process:
// When Calk Joints on Three Sides (C4 on 3 joints) and then the Fourth joint is an F4:
// For the fourth joint, should show Less than 0.03 gap OQE to the F4 signoff (yes or no).
// If the answer to the 0.03 gap yes or no is No then the next question should be "Fit Gap Per Drawing?" (yes or no). If the answer to that question is Yes, then it is ok. (Need validation that the answer must be Yes for the per drawing question.)
export const hideSpecialLeadCase = (relatedXrefs: RelatedXref[], oqe: RoutingTypeOqe) => {

  const specialJointF4Scenario = determineSpecialLeadL6Scenario(relatedXrefs || [])

  let hide = false;

  const secondaryID = relatedXrefs.find((related) => related.joint === oqe.relatedJointTitle)?.secId;  //This is the actual sec ID of the current Joint

  //console.log(secondaryID)
  // console.log(oqe.additionalRequirements)
  //console.log(oqe.oqe)
  // if (specialJointF4Scenario && oqe.oqe === "GAP") {  //Don't hide the GAP <.03 oqe per additonalRequirements json structure if special scenario is in play.
  //   // console.log(oqe.oqe)
  // }
  const oqeWithoutCounter = oqe?.oqe?.substring(0, oqe.oqe.lastIndexOf("_"));

  if (specialJointF4Scenario && oqeWithoutCounter === "FIT_GAP") {
    hide = true;
  }
  else if (!specialJointF4Scenario && oqeWithoutCounter === "FIT_GAP_PER_DRAWING") {
    hide = true;
  }
  else{
    const specialRules = getSpecialRules(oqe.additionalRequirements);

    const action = specialRules.length > 0 && specialRules[0].action
    const secondaryIDNot = specialRules.length > 0 && specialRules[0].secondaryIDNot

    if (secondaryID && !secondaryID.includes(secondaryIDNot) && action === "DISABLE") {
      // console.log(`Disable and Hide ${oqe.oqe}`)

      hide = true;
    }
  }

  return hide;
}

export const getSpecialRules = (additionalRequirements: string | null) => {

  let specialRules = [];

  if (additionalRequirements) {
    let json = JSON.parse(additionalRequirements)
    if (json.specialRules) {
      specialRules = json.specialRules;
    }

  }

  return specialRules;
}

export function getRelatedXREFAndSeqAtStatusLevel(statusLevel: string, relatedXREFS: RelatedXref[]) {
  let statusLevelXrefs: { xref: string; seq: string }[] = [];

  if (relatedXREFS) {
    relatedXREFS.map((xref) => {
      const level = xref.secId.slice(-2);
      if (level === statusLevel) {
        statusLevelXrefs.push({
          xref: xref.xref,
          seq: xref.seq,
        });
      }
    });
  }
  return statusLevelXrefs;
}

export function handleF1(signatures: SignatureWithOQESAndFiller[]): number {
  for (let i = 0; i < signatures.length; i++) {
    //Need to account for P (Prevs) as well from CC.  Whether S or P there should always be at most one valid un kicked record else it is in a corrupted state.
    if (isGoodSign(signatures[i].signature) && signatures[i].signature.routingType === 'SHEET FAB RTI') {
      const oqes = signatures[i].oqesCollection;
      for (let j = 0; j < oqes.length; j++) {
        if (oqes[j].name.includes('NUMBER_OF_LAYERS')) {
          return parseInt(oqes[j].value);
        }
      }
    }
  }

  return 0;
}

//Corrective Sign AUE.  Helper function for getFillersCollection to get unique list of collections.
const getFillerCollectionCounts = (allPreviousFillers: SignaturesOQES[]) => {

  const uniqueCollectionCount: number[] = [];

  allPreviousFillers && allPreviousFillers.map((prevFiller) => {
    uniqueCollectionCount.push(prevFiller.id.counter1)
  })
  return [...new Set(uniqueCollectionCount)]
}

//Method is used for SignFillers to get a correctly formatted list of any previous fillers from original signature.
export const getFillersCollection = (routingPendingSign: SignatureWithOQESAndFiller[], processType: string) => {

  let previousFillersArray: MapCollection = {}

  const allPreviousFillers = routingPendingSign && routingPendingSign[0].oqesCollection.filter(oqe => oqe.collectionName === "FILLERS_COLLECTION");

  const collectionsCounter = getFillerCollectionCounts(allPreviousFillers);

  collectionsCounter && collectionsCounter.map((collection) => {

    const singleFillerCollection = allPreviousFillers.filter(oqe => oqe.id.counter1 === collection);

    const prevMIC = singleFillerCollection.filter(oqe => oqe.name === "FILLER_MIC");
    const prevMaterialType = singleFillerCollection.filter(oqe => oqe.name === "FILLER_MAT_TYPE");
    const prevMatSize = singleFillerCollection.filter(oqe => oqe.name === "FILLER_MAT_SIZE");
    const prevRmrNum = singleFillerCollection.filter(oqe => oqe.name === "FILLER_RMR_NUM");
    const prevFillerNotRecordedMQS = singleFillerCollection.filter(oqe => oqe.name === "FILLER_NOT_RECORDED_MQS");

    // console.log("TYPE " + prevMaterialType[0]?.value)
    // console.log("SIZE " + prevMatSize[0]?.value)

    let rmrString = ""
    //rmr is the only value here that is completely optional and could be null, if that is the case we want to set it to blank
    if(prevRmrNum){
      if(prevRmrNum[0] && prevRmrNum[0].value){
        rmrString = prevRmrNum[0].value?.trim()
      }
    }

    if(processType === PROCESS_TYPES.P1){
      previousFillersArray = {...previousFillersArray, [collection-1]: { FillerMic: prevMIC[0]?.value, FillerMatType: prevMaterialType[0]?.value, FillerMatSize: prevMatSize[0]?.value, FillerRmrNum: rmrString, FillerNotRecordedMQS: prevFillerNotRecordedMQS[0]?.value, Counter: collection }};
    }
    else{
      previousFillersArray = {...previousFillersArray, [collection-1]: { FillerMic: prevMIC[0]?.value, FillerMatType: prevMaterialType[0]?.value, FillerMatSize: prevMatSize[0]?.value, Counter: collection }};
    }



    //previousFillersArray.push({ FillerMic: prevMIC[0] && prevMIC[0].value, FillerMatType: prevMaterialType[0] && prevMaterialType[0].value, FillerMatSize: prevMatSize[0] && prevMatSize[0].value, FillerRmrNum: rmrString, FillerNotRecordedMQS: prevFillerNotRecordedMQS[0] && prevFillerNotRecordedMQS[0].value, Counter: collection })
  })

  return previousFillersArray;
};
