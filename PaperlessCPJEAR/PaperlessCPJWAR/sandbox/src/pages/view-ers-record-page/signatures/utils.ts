import {
  getChildsParent,
  getCollectionType,
  getFinalDispKickedRtViewer,
  getRTType,
  gtaUsedOnAllLayers,
  validKickOQE
} from './helpers';
import {
  ErsInfo,
  RoutingSignature,
  RoutingTypeOqe,
  SignatureWithOQESAndFiller,
  User,
  Permissions,
  ErsDetails,
  SignWithOQESRequestParams,
  SignaturesOQES,
  Attachment,
  Routing, LeadInstallRequirements, RelatedXref, ValidateMultipleSignersResponse
} from '../../../model';
import { OqeField, PostCpjSignOffParameters, PostOtherSignOffParameters } from '../../../model/ers/ErsSignoff';
import {
  BURN_JS_RTI_B4,
  BURN_JS_TFA_B4,
  BUTT_WELD,
  CAULK_JS_NQI_FA_C4,
  CAULK_JS_RTI_C4,
  CAULK_JS_VT_INSP_C4_F4,
  CAULK_JS_VT_INSP_F4,
  FINAL_DMG_RTI_L6,
  FINAL_DMG_VT_INSP_L6,
  KICK_TO_WELD_ROOT,
  NORMAL_OQE,
  OQE_COLLECTIONS,
  P1_CONSUMABLE_INSERT,
  P1_FILE_RT_FILM_PACKS,
  P1_FINAL_LAYER_VT,
  P1_FINAL_PT_MT_INSP,
  P1_FVT_KICK_CORRECTED,
  P1_INT_KICK_CORRECTED,
  P1_INT_LAYER_INSPECTION,
  P1_POSTTACK,
  P1_PRETACK,
  P1_PT_MT_KICK_CORRECTED,
  P1_RECORDS_REVIEW,
  P1_ROOT_KICK_CORRECTED,
  P1_ROOT_NDT,
  P1_RT_KICK_5XVT,
  P1_RT_KICK_CORRECTED,
  P1_RT_SHOOTER,
  P2_POSTTACK,
  P2_PRETACK,
  P2_ROOT_UNSAT_CORRECTED,
  P2_UNSAT_CORRECTED,
  WELDINT_OR_FINAL,
  PIP_SCRIBE_LINE_INSP_P1,
  PIP_TRADE_RTI_P1,
  PIP_VT_INSP_P1,
  POLY_CHECK,
  POLY_LAYER,
  PROCESS_TYPES,
  QA_NQC_REVIEW_B4,
  QA_NQC_REVIEW_C4,
  QA_NQC_REVIEW_F1,
  QA_NQC_REVIEW_F4,
  QA_NQC_REVIEW_L3,
  QA_NQC_REVIEW_L6,
  SHEET_FAB_RTI_F1,
  SHEET_FAB_VT_INSP_F1,
  SHT_LAND_RTI_L3,
  SHT_LAND_VT_INSP_L3,
  KICK_IDENTIFIER,
  CONDITION_TYPE_REPLACE,
  CONDITION_TYPE_APPEND,
  LIST_ITEM_DELIMITER,
  CONDITION_TYPE_FILTER,
  P1_RT_VIEWER,
  P1_FIT,
  P1_TACK,
  P1_REFIT,
  P2_REFIT,
  POLY_PRE,
  P2_FIT,
  NQCI,
  NQCE,
  POLY_FINAL_ERS_ROUTING,
  HIDDEN_OQE,
  ROASSIGN,
  BURN_JS_VT_INSP,
  PIP_UT_INSP_P1,
  BURN_JS_UT_INSP_B4,
  P2_GRADE_A,
  BUDDYCHECK,
  PIP_IV_INSP_P1,
  BURN_JS_IV_INSP,
  SUBMIT_DISABLE_BG,
  SUBMIT_ENABLE_BG,
  NORMAL_CONDITIONS,
  STRUCT_APPLICABLE_PROCEDURE,
  STRUCT_PENETRANT_MANUFACTURER,
  STRUCT_PENETRANT_TYPE,
  OTHER_VALUE,
  NON_WELD,
  NON_WELD_INSPECTION,
  QA_NQC_REVIEW_FLEX_HOSE,
  NOT_NEW_MATERIAL,
  P1_WELDROOT,
  P2_RECORDS_REVIEW,
  P2_REFIT_BASE_MAT_5X_VT, P2_BASE_MAT_WELD_BUILD_UP, P2_ROOT_LAYER_5XVT, P2_FINAL_LAYER_VT, P2_WELD_ROOT_LAYER,
} from '../../../constants/Strings';
import { JSONArray, JSONObject } from './oqes/additionalRequirements';
import {ERSOverallData, GatherAllData, Override, PolySummaryThicknessData} from '../../../model/internal/Miscellaneous';
import { AttachmentOQEType } from './oqes/AttachmentOQE';
import { Condition } from './SignRoutingStepDrawer';
import {isLayeredRouting} from "../../../utils/ers";
import {poly} from "../../../utils/processTypeChecks";
import convertStringToNumber from "./validations/validatePOLY";
import {isNumber} from "../../../utils/Strings";
import { AlertDialogProps } from '@d604/origin-ui';
import {AccordionRoutingSignature} from "../../../model/general/AccordionRouting";
import {WeldProc} from "../../../model/ers/ersDetails";
import {CardComment} from "../../../model/general/CardComment";

//Checks if there previous oqes that aren't filled yet, if so it will return true to disable current one before previous one gets filled out
export function isOqeDisabledBasedOnOtherOqes(objOqes: RoutingTypeOqe[], oqe: string) {
  //PMO-1184 Drop 3 added thickness_mem oqes to be skipped over here. We dont want to disable 2 if 1 is empty. They could fill out either or
    if (oqe.endsWith('1') || oqe.startsWith("THICKESS_MEM") || !/\d$/.test(oqe)) return false;

  const oqeValues = new Map();

  for (const obj of objOqes) {
    oqeValues.set(obj.oqe, obj.value);
  }

  const currentIndex = objOqes.findIndex((obj) => obj.oqe === oqe);

  if (currentIndex === -1) return false;

  for (let i = currentIndex - 1; i >= 0; i--) {
    const obj = objOqes[i];

    if (!oqe.startsWith(obj.oqe.substring(0, obj.oqe.length - 1))) {
      break;
    }

    if (oqeValues.get(obj.oqe) === null || oqeValues.get(obj.oqe) === '' || oqeValues.get(obj.oqe) === undefined) {
      return true;
    }

    if (!(obj.oqeRequired === 'Y')) break;
  }

  return false;
}

//Added as part of PMO-1165 Drop 2 follow-up.  
//CGOLDM-2499 - Special conditional checks for Backgouge structural routing sign that keys off of signers OQE answers.
//if we are on structural back gouge routing and OQE is S09-NDT-PERFORMED or S09-YOKE-NO
// then check value entered by user for S09-BCKG-IND.  if Y then do not disable and leave as required
//CGOLDM-2500 - Mobile ERS - Conditional Applicable procedure and penetrant type and penetrant manufacturer
export function isStructuralOqeDisabledBasedOnConditionalAnswers(objOqes: OqeField[], oqe: string) {
  if (oqe === "S09-NDT-PERFORMED" || oqe === "S09-YOKE-NO") {  //CGOLDM-2499 Checks
    const backGougeRequired = objOqes.filter((obj) => obj.legacyName === "S09-BCKG-IND");
    if (backGougeRequired[0]?.value?.toUpperCase() !== "Y") {
      return true;
    }
  }
  else if(oqe === STRUCT_APPLICABLE_PROCEDURE || oqe === STRUCT_PENETRANT_TYPE){  //CGOLDM-2500 Check 1
    const ndt1value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-1")[0].value;
    const ndt2value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-2")[0].value;
    const ndt3value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-3")[0].value;

    if (((ndt1value !== "MT" && ndt1value !== "PT" && ndt1value !== "ET")
      && (ndt2value !== "MT" && ndt2value !== "PT" && ndt2value !== "ET")
      && (ndt3value !== "MT" && ndt3value !== "PT" && ndt3value !== "ET"))) {
      return true;
    }
  }
  else if(oqe === "S10-YOKE-PROD-IND"){
    const ndt1value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-1")[0].value;
    const ndt2value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-2")[0].value;
    const ndt3value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-3")[0].value;

    if(((ndt1value !== "MT") && (ndt2value !== "MT") && (ndt3value !== "MT"))){
      return true;
    }
  }

  return false;
}

//Added as part of PMO-1165 Drop 2 follow-up.  
//CGOLDM-2500 - Mobile ERS - Conditional Applicable procedure and penetrant type and penetrant manufacturer
// Default is to return true as string unless it is special case of Taper Inspection second sign where YOKE or PROD is readOnly but empty value.  
// S10-MT-PT-APPLIC-PROCED can also return on second sign a empty value readOnly, required value which mobile side needs  to override to allow enabled submit.  
// In this scenario we must allow override the dxc given value of required = "true", this is a valid scenario for Taper Inspection second signature special cases.
export function getSpecialStructuralRequiredState(oqe: OqeField) {
  if (oqe?.legacyName === "S10-YOKE-PROD-IND" || oqe?.legacyName === "S10-MT-PT-APPLIC-PROCED") {
    if (oqe?.readOnly === "Y" && oqe?.required === "T" && oqe?.value === "") {
      return "F"
    }
  }

  return "T"
}

//Added as part of PMO-1165 Drop 2 follow-up.  
//CGOLDM-2500 - Mobile ERS - Conditional Applicable procedure and penetrant type and penetrant manufacturer
// Default is to return false as string unless it is special case of Taper Inspection 1st sign where YOKE or PROD is not readOnly but forced to be required.  
// In this scenario we must allow override the dxc given value of required = "false", this is a valid scenario for Taper Inspection 1st signature special cases.
export function getSpecialStructuralNotRequiredState(oqe: OqeField) {
  if (oqe?.legacyName === "S10-YOKE-PROD-IND" || oqe?.legacyName === "S10-MT-PT-APPLIC-PROCED") {
   if (oqe?.readOnly === "N" && oqe?.required === "F") {
      return "T"
    }
  }

  return "F"
}

//Added as part of PMO-1165 Drop 2 follow-up.  
//CGOLDM-2500 - Mobile ERS - Conditional Applicable procedure and penetrant type and penetrant manufacturer
//  Enable special conditional oqes below if conditions become true.
export function isStructuralOqeEnabledBasedOnConditionalAnswers(objOqes: OqeField[], oqe: string) {

 if(oqe === STRUCT_APPLICABLE_PROCEDURE){
  const ndt1value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-1")[0].value;
  const ndt2value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-2")[0].value;
  const ndt3value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-3")[0].value;

    // console.log("NDT1 " + ndt1value + " NDT 2 " + ndt2value + " NDT 3 " + ndt3value);

   if (ndt1value === "MT" || ndt1value === "PT" || ndt1value === "ET"
     || ndt2value === "MT" || ndt2value === "PT" || ndt2value === "ET"
     || ndt3value === "MT" || ndt3value === "PT" || ndt3value === "ET") {
     return true;
   }
  }
  else if(oqe === "S10-YOKE-PROD-IND"){
    const ndt1value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-1")[0].value;
    const ndt2value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-2")[0].value;
    const ndt3value = objOqes.filter((obj) => obj.legacyName === "S10-NDT-PERFORMED-3")[0].value;

    if((ndt1value === "MT" || ndt2value === "MT" || ndt3value === "MT")){
      return true;
    }
  }

  return false;
}

//if we are on structural back gouge routing and OQE is S09-NDT-PERFORMED or S09-YOKE-NO
// then check value entered by user for S09-BCKG-IND.  if Y then do not disable and leave as required
export function isSpecialStructuralScenarios(payload: PostCpjSignOffParameters,) {

  const oqesList = payload.oqeFieldList.oqeField;

  const backGougeRequired = oqesList.filter((obj) => obj.legacyName === "S09-BCKG-IND");
  const ndtPerformed = oqesList.filter((obj) => obj.legacyName === "S09-NDT-PERFORMED");
  const yokeNo = oqesList.filter((obj) => obj.legacyName === "S09-YOKE-NO");

  const bgRequiredValue = backGougeRequired[0]?.value?.toUpperCase();

  if(bgRequiredValue === undefined ){  //Not on Backgouge special condition checks
    return NORMAL_CONDITIONS
  }
  else if (bgRequiredValue === "") {  //Required OQE and must be filled out
    return SUBMIT_DISABLE_BG;
  }
  else if (bgRequiredValue !== "Y" ) {  // Y, N or C oqes allowed here where N and C entries do not require NDT and Yoke No. 
  // else if (bgRequiredValue === "N" || bgRequiredValue === "C" ) {  // Y, N or C oqes allowed here where N and C entries do not require NDT and Yoke No. 
    return SUBMIT_ENABLE_BG;
  }
  else if (bgRequiredValue === "Y" && ndtPerformed[0]?.value?.toUpperCase() !== "" && yokeNo[0]?.value?.toUpperCase() !== "") {  //Y and all required OQES filled out
    return SUBMIT_ENABLE_BG;
  }
}

export function isStructuralOqeDisabledBasedOnOtherOqes(objOqes: OqeField[], oqe: string) {
  if (oqe.endsWith('1') || !/\d$/.test(oqe)) return false;

  const oqeValues = new Map();

  for (const obj of objOqes) {
    oqeValues.set(obj.legacyName, obj.value);
  }

  const currentIndex = objOqes.findIndex((obj) => obj.legacyName === oqe);

  if (currentIndex === -1) return false;

  for (let i = currentIndex - 1; i >= 0; i--) {
    const obj = objOqes[i];

    if (!oqe.startsWith(obj.legacyName.substring(0, obj.legacyName.length - 1))) {
      break;
    }

    if (oqeValues.get(obj.legacyName) === null || oqeValues.get(obj.legacyName) === '' || oqeValues.get(obj.legacyName) === undefined) {
      return true;
    }

    if (!(obj.required === 'T')) break;
  }

  return false;
}


//CGOLDM-2500 - Mobile ERS - Conditional Applicable procedure and penetrant type and penetrant manufacturer
export function getStructuralSpecialConditions(currentRouting: string, oqe: OqeField, signatureStructuralForm: PostOtherSignOffParameters) {

  if (currentRouting === "INSP" && oqe.legacyName === STRUCT_APPLICABLE_PROCEDURE) {

    const procedureSelected = signatureStructuralForm.oqeFieldList.oqeField.filter((obj) => obj.legacyName === STRUCT_APPLICABLE_PROCEDURE)[0].value;
    const otherPleaseSpecify = signatureStructuralForm.oqeFieldList.oqeField.filter((obj) => obj.legacyName === STRUCT_APPLICABLE_PROCEDURE)[0]?.secondaryValue;
    const penetrantMfg = signatureStructuralForm.oqeFieldList.oqeField.filter((obj) => obj.legacyName === STRUCT_PENETRANT_MANUFACTURER)[0].value;
    const penetrantType = signatureStructuralForm.oqeFieldList.oqeField.filter((obj) => obj.legacyName === STRUCT_PENETRANT_TYPE)[0].value;

    if (procedureSelected?.includes("(PT)") && penetrantMfg === "") {
      return STRUCT_PENETRANT_MANUFACTURER
    }
    else if (procedureSelected?.includes("(PT)") && penetrantType === "") {
      return STRUCT_PENETRANT_TYPE
    }
    else if (procedureSelected?.includes("Other") && otherPleaseSpecify === "") {
      return OTHER_VALUE
    }
  }
}

export function checkForMQSIdOQE(selectedSeqSignatures: SignatureWithOQESAndFiller[], mqsNumber: number){
  //PMO-1184 Drop 3 we are adding a mqs id 1 and id 2 field to the information tab. It is populated
  //Based on user entry on Part 1 MQS ID/MIC (for MQS ID 1) and
  //Part 2 MQS ID/MIC (for MQS ID 2). If nothing is found we return ''

  const goodFitSign = selectedSeqSignatures.find(s => (isGoodSign(s.signature) && s.signature.routingType==="FIT")) || null

  if(goodFitSign){
    const oqes = goodFitSign.oqesCollection
    //MQS ID/MIC/material traceability number (for MQS ID 1)
    if(mqsNumber == 1){
      const mqsOQE = oqes.find(o => (o.name === "PART_1_MQS")) || null
      //Check to see that we found the oqe, and that the oqe has a value even when trimmed
      //by default our values in the oqe table are just a blank space if the user didnt enter anything
      //if thats the case we dont want it to return the ' ' value
      if(mqsOQE && mqsOQE.value.trim()){
        return mqsOQE.value
      }

    }
    //MQS ID/MIC/material traceability number (for MQS ID 2)
    if(mqsNumber == 2){
      const mqsOQE = oqes.find(o => (o.name === "PART_2_MQS")) || null
      //Check to see that we found the oqe, and that the oqe has a value even when trimmed
      //by default our values in the oqe table are just a blank space if the user didnt enter anything
      //if thats the case we dont want it to return the ' ' value
      if(mqsOQE && mqsOQE.value.trim()){
        return mqsOQE.value
      }
    }
  }

  return ''
}

export function isMQSOqeRequired(oqe: RoutingTypeOqe, ersInfo: ErsInfo | undefined, smc1?: string, smc2?: string){
  //for Part 1 MQS ID/MIC we will be checking against mat level 1
  if(oqe.oqe === "PART_1_MQS"){
    // This field always appears in this routing but is only required when the following occurs
    // DYPN “Material Level 1” field equals “1”;
    if(ersInfo?.matlLevel1 == "1"){
      return true
    } // DYPN “Material Level 1” field equals “N” and “SUBSAFE” field equals “H”.
    else if(ersInfo?.matlLevel1 == "N"){
      if(ersInfo?.subSafe == "H"){
        return true
      }
      // DYPN “Material Level 1” field equals “N”, “SUBSAFE” field does not equal “H”, and “Submarine Material Certification”
      // field equals “1” in the “Shipyard Specific” tab of the CPC Item Details screen for the DYPN EB part number
      else{
        //TODO1184 CPC service is not yet implemented so we will need to add this later on
        if (ersInfo?.matlLevel1 == "N" && ersInfo?.subSafe != "H" && smc1 == "1" && ersInfo?.jointDesignation == "P-17"){
                    return true;
        }

      }
    }
  }
  //for Part 2 MQS ID/MIC we will be checking against mat level 2
  else if(oqe.oqe === "PART_2_MQS"){
    // This field always appears in this routing but is only required when the following occurs
    // DYPN “Material Level 2” field equals “1”;
    if(ersInfo?.matlLevel2 == "1"){
      return true
    } // DYPN “Material Level 2” field equals “N” and “SUBSAFE” field equals “H”.
    else if(ersInfo?.matlLevel2 == "N"){
      if(ersInfo?.subSafe == "H"){
        return true
      }
          // DYPN “Material Level 2” field equals “N”, “SUBSAFE” field does not equal “H”, and “Submarine Material Certification”
      // field equals “1” in the “Shipyard Specific” tab of the CPC Item Details screen for the DYPN EB part number
      else{
        //TODO1184 CPC service is not yet implemented so we will need to add this later on
        if(ersInfo?.matlLevel2 == "N" && ersInfo?.subSafe != "H" && smc2 == "1" && ersInfo?.jointDesignation == "P-17"){
                    return true;
        }
      }
    }
  }

  return false
}

//PMO-1184 Drop 3 expanding this function to handle special cases
export function isOqeRequired(oqe: RoutingTypeOqe, ersInfo?: ErsInfo, smc1?: string, smc2?: string) {
  if(oqe.oqe === "PART_1_MQS" || oqe.oqe === "PART_2_MQS"){
    return isMQSOqeRequired(oqe, ersInfo, smc1, smc2)
  }
  else{
    return oqe.oqeRequired?.toUpperCase() === 'Y';
  }
}



export function generateCollectionLabel(oqeName: string) {
  if (!oqeName.endsWith('_COLLECTION')) return 'Collection Title';

  let label = oqeName.slice(0, -11);

  let words = label.split('_');

  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
  }

  label = words.join(' ');
  return label;
}

export const getOpto = (info: ErsInfo): boolean => {
  const ic2 = info.ic2 && info.ic2.trim();
  const jointNumber = info.jointNum && info.jointNum.trim();
  const finalJointNumChar = jointNumber.charAt(jointNumber.length - 1);

  if (ic2 === 'OPTO' || finalJointNumChar.toUpperCase() === 'E') {
    return true;
  } else {
    return false;
  }
};

export const jsiNoteInvoked = (info: ErsInfo, note: string): boolean => {
  const jsi1 = info.jsiRemarks1;
  const jsi2 = info.jsiRemarks2;
  const jsi3 = info.jsiRemarks3;
  const allJSIRemarks = jsi1 + jsi2 + jsi3;

  if (allJSIRemarks.includes(note)) {
    return true;
  } else {
    return false;
  }
};

export class SpecialConditionsP1 {
  info: ErsInfo;
  rtType: string;
  opto_: boolean;
  note4016_: boolean;
  note4042_: boolean;

  constructor(infoObject: ErsInfo) {
    this.info = infoObject;
    this.rtType = getRTType(infoObject);
    this.opto_ = getOpto(infoObject);
    this.note4016_ = jsiNoteInvoked(infoObject, '4016');
    this.note4042_ = jsiNoteInvoked(infoObject, '4042');
  }

  getRTType() {
    return this.rtType;
  }

  getLeadTrade() {
    return this.info && this.info.leadTrade;
  }

  buttWeld() {
    return getIsJointButtWeld(this.info);
  }

  opto() {
    return this.opto_;
  }

  note4016() {
    return this.note4016_;
  }

  note4042() {
    return this.note4042_;
  }

  getJointNum() {
    return this.info ? this.info.jointNum : '';
  }

  getSecondaryID() {
    return this.info ? this.info.secondaryId : '';
  }

  getSecondaryIDExtension() {
    return this.info ? this.info.secondaryIdExt : '';
  }

  currentStates() {
    // console.log(`%cSpecial Condition States`, 'color: yellow; background: black; padding: 4px');
    // console.log(`RT Type: ${this.rtType}`);
    // console.log(`OPTO: ${this.opto_}`);
    // console.log(`Joint Num: ${this.getJointNum()}`);
    // console.log(`Lead Trade: ${this.getLeadTrade()}`);
    // console.log(`Butt Weld (WB): ${this.buttWeld()}`);
    // console.log(`4016 Invoked: ${this.note4016_}`);
    // console.log(`4042 Invoked: ${this.note4042_}`);
  }
}

export type SpecialConditionsP1Type = InstanceType<typeof SpecialConditionsP1>;

export const getSpecialConditions = (info: ErsInfo): SpecialConditionsP1Type => {
  const sc = new SpecialConditionsP1(info);

  return sc;
};

export function getIsJointButtWeld(info: ErsInfo) {
  return info?.jointType === BUTT_WELD;
}

const removeFieldFromArray = (array: string[], value: string) => {
  const stringIndex = array.findIndex((oqe) => oqe === value);
  if (stringIndex !== -1) {
    return [...new Set(array.filter((item) => item !== value))];
  } else {
    return [...new Set(array)];
  }
};

export const disableBasedOnAdditionalReqs = (
  { oqe, additionalRequirements }: RoutingTypeOqe,
  disabledFields: React.MutableRefObject<string[]>,
  parentOQEsWithJSON: React.MutableRefObject<Map<string, JSONObject>>,
  parentOQEsValues: Map<string, string>
) => {

  if (additionalRequirements) {
    const json = JSON.parse(additionalRequirements);
    let parentOQEName = "";

    if(json.collectionParent) {
      const collectionCount = oqe.substring(oqe.lastIndexOf("_")+1, oqe.length);
      parentOQEName = `${json.parentOQE}_${collectionCount}`;
    }
    else{
      parentOQEName = json.parentOQE
    }

    if (parentOQEName) {
      const parentJson = parentOQEsWithJSON?.current.get(parentOQEName);
      const attributeGroups = (parentJson?.attributeGroups as JSONArray) || undefined;

      if (attributeGroups) {
        let enableFound = false;
        let attribute;
        let validValues;
        for (attribute of attributeGroups) {
          const i = attribute as JSONObject;
          const action = i.action as string;

          if (action === 'ENABLE') {
            enableFound = true;
            const childOQEs = i.childOQES as string[];
            //console.log("CHILD OQES")
            //console.log(i)
            //console.log(childOQEs)
            let j;
            for (j of childOQEs) {
              // if it is part of a collection we need to strip off the counter before comparing
              if(json.collectionParent) {
                const idWithoutCounter = oqe.substring(0, oqe.lastIndexOf("_"));
                if (j === idWithoutCounter) {
                  validValues = i.values as string[];
                }
              }
              else{
                if (j === oqe) {
                  validValues = i.values as string[];
                }
              }
            }
          }
        }

        if (enableFound === true) {

          let k;
          if (validValues) {
            for (k of validValues) {
               const value = parentOQEsValues.get(parentOQEName);


              //console.log("valid value / value")
              //console.log(k + " / " + value)

              if (k === value) {
                //console.log("found a valid value")
                // enable field

                disabledFields.current = removeFieldFromArray(disabledFields.current, oqe);
                return false;
              }
            }
          }
          // disable the field, no valid values
          // also return the field to default

          if (!disabledFields.current?.includes(oqe)) {
            disabledFields.current.push(oqe);
          }
          return true;
        } else {
          //in this case the parent has attribute groups, but none of them are the enable/disable type

          disabledFields.current = removeFieldFromArray(disabledFields.current, oqe);
          return false;
        }
      }
    }
  }
  // keep field enabled, this oqe doesnt need to look at enable/disable logic since it has no additional requirements
  disabledFields.current = removeFieldFromArray(disabledFields?.current, oqe);
  return false;
};

export const checkForCorrectiveSignAdditionalReqs = ({ additionalRequirements }: RoutingTypeOqe): boolean => {
  let disableOQE = false;

  if (additionalRequirements) {
    const json = JSON.parse(additionalRequirements);
    if (json.disableForCorrective) {
      if (json.disableForCorrective == true) {
        disableOQE = true;
      }
    }
  }

  return disableOQE;
};

//PMO-1184 Drop 3 For "Thickest mem is part 1" and "Thickest mem is part 2" oqes we only want to enable them if the TECH_SHEET_USED oqe has Y09A02, Y09H01, Y09H05, or Y10H01
export const checkForSpecificWeldProcs = (field: RoutingTypeOqe, signatureNonStructuralForm: RoutingTypeOqe[]) => {

  const weldProcOqe = signatureNonStructuralForm?.find((o) => o.oqe === "TECH_SHEET_USED")

  if(weldProcOqe && weldProcOqe.value && (weldProcOqe.value.startsWith("Y09A02") || weldProcOqe.value.startsWith("Y09H01") || weldProcOqe.value.startsWith("Y09H05") || weldProcOqe.value.startsWith("Y10H01"))){
    return false
  }

  // If we are returning true and disabling it, we need to reset the value to blank in case somebody had already put oqe in the field then switched the tech sheet
  field.value = ""
  return true
}

//CGOLDM-1969.  Special Scenario for F4 Joint hide/show enable/disabling features
// 2. For Final Damage VT Inspection step of an L6 process:
// When Calk Joints on Three Sides (C4 on 3 joints) and then the Fourth joint is an F4:
// For the fourth joint, should show Less than 0.03 gap OQE to the F4 signoff (yes or no).
// If the answer to the 0.03 gap yes or no is No then the next question should be "Fit Gap Per Drawing?" (yes or no). If the answer to that question is Yes, then it is ok. (Need validation that the answer must be Yes for the per drawing question.)
export const determineSpecialLeadL6Scenario = (relatedXREFS: RelatedXref[]) => {

      let specialScenario = false;
      let jointC4Count = 0;
      let joinF4Count = 0;

      if (relatedXREFS) {
        relatedXREFS.forEach(xref => {
          const secondaryID = xref.secId;
          secondaryID.includes("C4") && jointC4Count++
          secondaryID.includes("F4") && joinF4Count++
        })
      }

      // console.log(`C4 Count: ${jointC4Count} F4 Count: ${joinF4Count}`)

      if (joinF4Count === 1 && jointC4Count === 3) {
        specialScenario = true;
      }

      return specialScenario;
    }

export const findPendingSigns = (cpjSignatures: SignatureWithOQESAndFiller[], currentRouting: string) => {
  // console.log("Current Routing: " + currentRouting)

  //Filter out based on the current routing and if it is a Pending.
  const routingPendingSign = cpjSignatures.filter((signature) => signature.signature.pending === 'P');

  //If there is a pending there should only be one at most for each routing.  Flag error notify if more than one Pending is returned?
  //notify(ERROR multiple Pendings for this routing)

  return routingPendingSign;
};

export function isSuperUser(permissions: Permissions) {
  return permissions.isSuperUser === 'Y';
}

export function getPendingNoMatch(cpjSignatures: SignatureWithOQESAndFiller[], currentRouting: string, userInfo: User, isCPJSuperUser: boolean): boolean {
  //List of all signatures for this xref/seq.  If we find a Pending "P" sign for this routing then we know this is a administrative update
  // Editoral, Rework or Cut Chit scenario.
  const pendingSigns = findPendingSigns(cpjSignatures, currentRouting);
  if (pendingSigns.length > 0) {
    if (pendingSigns[0].signature.correctiveSignerBadge !== userInfo.badge && !isCPJSuperUser) {
      return true;
    }
  }
  return false;
}

export function getEditorialOverrideFound(cpjSignatures: SignatureWithOQESAndFiller[], currentRouting: string, userInfo: User, isCPJSuperUser: boolean, overrides: Override[]): boolean {
  //List of all signatures for this xref/seq.  If we find a Pending "P" sign for this routing then we know this is a administrative update
  // Editoral, Rework or Cut Chit scenario.
  const pendingSigns = findPendingSigns(cpjSignatures, currentRouting);
  if (pendingSigns.length > 0) {
    if (pendingSigns[0].signature.correctiveSignerBadge !== userInfo.badge && !isCPJSuperUser) {
      const foundEditorial = checkForEditorialOverride(userInfo.badge, currentRouting, overrides);

      return foundEditorial;
    }
  }
  return false;
}

export function buddyCheckSameBadge(userInfo: User, signatures: SignatureWithOQESAndFiller[]) {

  const currentBadge = userInfo?.badge

  const lastGoodFitSign = signatures.find((sig) => isGoodSign(sig.signature) && sig.signature.routingType === P2_FIT)

  if(lastGoodFitSign?.signature && currentBadge){
    return true
  }

  return false
}

export function validateNumericEntry(value: string, additionalRequirementsObject: any, displayType2: string) {
  let isValid = true;
  if (displayType2 === "INTEGER") {
    if (!isNumber(value) || value.includes("/") || value.includes(".") || value.includes(" ")) {
      isValid = false;
    }
  } else {
    if (value === "/") {
      isValid = false;
    }
    if (value.indexOf(" ") >= 0 && value.includes(".")) {
      isValid = false;
    }
    if (value.indexOf("/") !== -1 && value.indexOf("/") < value.indexOf(" ")) {
      isValid = false;
    }
    if (additionalRequirementsObject) {
      const {allowNegative} = additionalRequirementsObject;
      if (!allowNegative && value.includes("-")) {
        isValid = false;
      }
    }
    if (value.includes("/") && value.indexOf(" ") === -1) {
      const fractionParts = value.split("/");
      const [numerator, denominator] = fractionParts;
      if (fractionParts.length > 2) {
        isValid = false;
      }
      if (numerator.includes(".") || !isNumber(numerator)) {
        isValid = false;
      }
      if (denominator.length > 0) {
        if (denominator.includes(".") || !isNumber(denominator)) {
          isValid = false;
        }
      }
    }
    else if (value.indexOf(" ") >= 0 && !value.includes(".")) {
      const fractionParts = value.split(" ");
      const [number, fraction] = fractionParts;
      const numberOfSpaces = value.length - number.length - fraction.length;
      if (fractionParts.length > 2 || numberOfSpaces !== 1 || !isNumber(number)) {
        isValid = false;
      }
      if (fraction?.length > 0 && fractionParts.length < 3) {
        if (fraction.includes("/")) {
          const fractionParts = fraction.split("/");
          const [numerator, denominator] = fractionParts;
          if (fractionParts.length > 2) {
            isValid = false;
          }
          if (fraction === "/") {
            isValid = false;
          }
          if (numerator.includes(".") || !isNumber(numerator)) {
            isValid = false;
          }
          if (denominator.length > 0) {
            if (denominator.includes(".") || !isNumber(denominator)) {
              isValid = false;
            }
          }
        } else {
          if (fraction.includes(".") || !isNumber(fraction)) {
            isValid = false;
          }
        }
      }
    }
    else if (isNumber(value)) {
      if (additionalRequirementsObject) {
        const {maxCharsBeforeDecimal, maxCharsAfterDecimal} = additionalRequirementsObject;
        if (maxCharsBeforeDecimal && maxCharsAfterDecimal) {
          const maximumNumberOfDigits = maxCharsBeforeDecimal + 1 + maxCharsAfterDecimal;
          const afterDecimalString = value.split(".")[1];
          if (value.length > maxCharsBeforeDecimal) {
            if (!value.includes(".")) {
              isValid = false;
            }
          }
          if (value.length > maximumNumberOfDigits) {
            isValid = false;
          }
          if (value.includes(".") && afterDecimalString.length > maxCharsAfterDecimal) {
            isValid = false;
          }
        }
      }
    } else {
      if (!isNumber(value)) {
        isValid = false;
      }
    }
  }

  return isValid;
}

export function checkForEditorialOverride(badge: string, routingType: string, overrides: Override[]) {
  let i;
  for (i of overrides) {
    if (i.active === 'Y' && i.id.badge === badge && i.id.routingType === routingType && i.id.validationType === 'EDITORIAL') {
      return true;
    }
  }

  return false;
}

//Takes in an array of functions that check a "disable OQE" condition and return a boolean (true = disabled),
//and executes them, returning true as soon as one is met or false if none of them apply
export function isOQEDisabled(checks: (() => boolean)[]) {
  for (let i = 0; i < checks.length; ++i) {
    if (checks[i]()) return true;
  }

  return false;
}

export const checkIfTempOqeRequired = (ufMaterialType1: string, ufMaterialType2: string) => {
  let oqeRequired = false;

  // this commented out block is the old logic, leaving incase we need to switch back. changed 3/2/23
  // //both start with hy, set 1 of pre heat and interpass is required
  // if(ufMaterialType1 && ufMaterialType1.startsWith("HY") && ufMaterialType2 && ufMaterialType2.startsWith("HY")){
  //     if(oqe === "PRE_HEAT_1" || oqe === "INTERPASS_1"){
  //         oqeRequired = true
  //     }
  // }
  // //only mat type 1 is hy, set 1 or 2 of pre heat and interpass are required
  // else if(ufMaterialType1 && ufMaterialType1.startsWith("HY") && !(ufMaterialType2 && ufMaterialType2.startsWith("HY"))){
  //     oqeRequired = true
  // }
  // //only mat type 2 is hy, set 1 or 2 of pre heat and interpass are required
  // else if(!(ufMaterialType1 && ufMaterialType1.startsWith("HY")) && ufMaterialType2 && ufMaterialType2.startsWith("HY")){
  //     oqeRequired = true
  // }
  // // neither are hy, neither set 1 or 2 of pre heat and interpass are required

  //either start with hy, pre heat 2 and interpass 2 are required
  if ((ufMaterialType1 && ufMaterialType1.startsWith('HY')) || (ufMaterialType2 && ufMaterialType2.startsWith('HY'))) {
    oqeRequired = true;
  }

  return oqeRequired;
};

const checkPrecision = (precision: string, value: string, length: string) => {
  let valueSplit = value.toString().split('.');

  if (valueSplit.length > 2) {
    return false;
  } else if (valueSplit.length > 1 && valueSplit[1].length === 0) {
    return false;
  } else if (valueSplit.length > 1 && valueSplit[1].length > 0) {
    //if the number has a decimal point with digits after it
    const userPrecision = String(valueSplit[1].length); //length of digits after the decimal

    if (userPrecision <= precision) {
      //If user precision is less than or equal to precision
      return true;
    } else {
      return false;
    }
  } else {
    //whole integer no decimal

    const trueLength = parseInt(length) - parseInt(precision);

    if (value.length <= trueLength) {
      return true;
    } else {
      return false;
    }
  }
};

export const checkOnLengthAndRounding = (oqe: OqeField) => {
  //Second parameter oqeValue is used only for Correction Factor rounding
  let value = oqe.value; //since we want to use its live updated value rather than the original oqe value

  let oqeLengthForNumbers: number;

  if (parseInt(oqe.precision) > 0) {
    oqeLengthForNumbers = parseInt(oqe.length) + 1;
  } else {
    oqeLengthForNumbers = parseInt(oqe.length);
  }

  if (oqe.roundValue === 'T') {
    return Math.round(parseFloat(value)).toString();
  }
  //if whole number with no decimal need to see if the whole number + room for precision would fit
  else if (oqe.type === 'NUMBER' && parseFloat(value) % 1 === 0 && !value.includes('.')) {
    const precision = oqe.precision;

    let lengthWithPrecision = 0;

    // console.log('step');
    if (parseInt(precision) === 0) {
      lengthWithPrecision = value.length;
    } else if (parseInt(precision) > 0) {
      lengthWithPrecision = value.length + parseInt(precision) + 1; // precision is how many after the decimal, need to add 1 to account for decimal
    }

    if (lengthWithPrecision > oqeLengthForNumbers) {
      return '';
    } else {
      return value;
    }
  } else if (oqe.type === 'NUMBER' && (value.length > oqeLengthForNumbers || !checkPrecision(oqe.precision, value, oqe.length))) {
    const precision = oqe.precision;

    let num = Number(value);

    let factor = Math.pow(10, parseFloat(precision));

    const rounded = Math.round(num * factor) / factor;

    const roundedString = String(rounded); //to check whole numbers w/out a decimal

    let roundedLength = String(rounded).length;

    if (rounded % 1 == 0 && !roundedString.includes('.')) {
      //whole number without a decimal
      if (parseInt(precision) === 0) {
        // console.log(roundedLength);

        roundedLength = roundedLength; //if precision is 0 we do not need to make sure precision + a decimal can fit.
      } else if (parseInt(precision) > 0) {
        roundedLength = roundedLength + parseInt(precision) + 1; //need to make sure the whole integer would fit + room for decimal and precision
      }
    }

    if (roundedLength > oqeLengthForNumbers) {
      return '';
    }

    return Number(rounded).toString();
  } else if (oqe.type === 'STRING' && value.length > parseInt(oqe.length)) {
    let precision;

    const length = parseInt(oqe.length);

    let valueSplit = value.toString().split('.');

    if (valueSplit.length > 1) {
      //if the number has a decimal point with digits after it (and therefore we can format it to fit)
      const beforeDec = String(valueSplit[0]);
      precision = Number(length - beforeDec.length - 1); // subtract 1 here to account for the decimal
    } else {
      //this was a whole number that was too long for the field, leave blank to allow for user input
      return '';
    }

    let num = Number(value);

    let factor = Math.pow(10, precision);

    const rounded = Math.round(num * factor) / factor;

    if (String(rounded).length > length) {
      return '';
    }

    return String(rounded).toString();
  } else {
    return value;
  }
};

function getFillersDisplyName(key: string, collectionIndex: number) {
  if (key === 'FillerMatSize') {
    return `Filler Material Size ${collectionIndex}`;
  }
  if (key === 'FillerMatType') {
    return `Filler Material Type ${collectionIndex}`;
  }

  if (key === 'FillerMic') {
    return `Filler MIC ${collectionIndex}`;
  }

  if (key === 'FillerRmrNum') {
    return `Filler RMR Number ${collectionIndex}`;
  }

  if (key === 'FillerNotRecordedMQS') {
    return `Filler Not Recorded MQS ${collectionIndex}`;
  }
  return '';
}

function getFillersName(key: string) {
  if (key === 'FillerMatSize') {
    return 'FILLER_MAT_SIZE';
  }
  if (key === 'FillerMatType') {
    return 'FILLER_MAT_TYPE';
  }

  if (key === 'FillerMic') {
    return 'FILLER_MIC';
  }

  if (key === 'FillerRmrNum') {
    return 'FILLER_RMR_NUM';
  }

  if (key === 'FillerNotRecordedMQS') {
    return 'FILLER_NOT_RECORDED_MQS';
  }
  return '';
}

function generateOqesCollectionsForPayload(
  signatureNonStructuralForm: RoutingTypeOqe[],
  signatureNonStructuralFormCollections: RoutingTypeOqe[],
  currentRouting: string,
  ersDetails: ErsDetails,
  numberOfLayers: number,
  signatureType: string,
  currentLayer: string,
  processType: string,
  thicknessSummary?: PolySummaryThicknessData | null,
  level4Related?: RelatedXref[]
) {
  const payloadObj: { [key: string]: SignaturesOQES } = {};
  let index = 0;
  let collectionIndex = 0;
  let nonCollectionIndex = 0;
  let hiddenOqeIndex = 100;
  // console.log(signatureNonStructuralForm, 'INSIDE PAYLOAD');
  signatureNonStructuralForm.forEach((oqe) => {
    if (oqe.displayType === "NUMBER") {
      const {value, oqe: name} = oqe;
      if (typeof value === "string" && value.includes("/")) {
        const fraction = value.split(" ")[1] ?? value;
        const [numerator, denominator] = fraction.split("/");
        if (numerator.length > 0 && denominator.length > 0) {
          createHiddenOQE(ersDetails.xref, ersDetails.sequence, currentRouting, name, value, payloadObj, hiddenOqeIndex);
          ++hiddenOqeIndex;
        }
       }
    }
    if (oqe.oqe === OQE_COLLECTIONS.FILLERS_COLLECTION && signatureType !== 'Kick') {
      // console.log(oqe, 'oqeFILLERS');
      const value = oqe.value;
      if (value) {
        Object.entries(value).forEach(([key, oqeCollection]) => {
          const fillerOqes = oqeCollection as any;

          const Counter = fillerOqes?.Counter || 1;

          let fillerCounter = 1;

          Object.entries(fillerOqes).forEach(([key, value]) => {
            if (key !== 'Counter') {
              const fillerValue = value as string;
              const displayName = getFillersDisplyName(key, Counter);
              const name = getFillersName(key);

              payloadObj[index] = {
                id: {
                  signatureId: 0,
                  counter1: Counter,
                  counter2: fillerCounter,
                  xrefSeq: ersDetails.sequence,
                  xrefId: ersDetails.xref,
                },
                collectionName: OQE_COLLECTIONS.FILLERS_COLLECTION,
                displayName: displayName,
                name: name,
                value: fillerValue.toUpperCase() || ' ',
                oqeType: '',
              };
              fillerCounter++;
              index++;
            }
          });
        });
      }

      return;
    }

    if ((signatureType === 'Partial' || signatureType === 'Sign') && oqe.oqe.startsWith(KICK_IDENTIFIER)) return;

    if (signatureType === 'Kick'){

      if(!validKickOQE(oqe)){
        return;
      }

    }

    if (!(oqe.displayType === 'ATTACHMENT')) {
      const oqeDisplayType = oqe.displayType2 === 'DATE';

      const value = oqeDisplayType ? (oqe.value ? oqe?.value?.toDate().toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10)) : oqe.value;
      payloadObj[index] = {
        id: {
          signatureId: 0,
          counter1: nonCollectionIndex + 1,
          xrefSeq: ersDetails.sequence,
          xrefId: ersDetails.xref,
        },
        collectionName: currentRouting,
        displayName: oqe.oqeDisplayname,
        name: oqe.oqe,
        value: value ? value.toUpperCase() : ' ',
        oqeType: 'NORMAL',
      };
      index++;
      nonCollectionIndex++;
    }
  });

  signatureNonStructuralFormCollections.forEach((oqe) => {
    if (oqe.displayType === 'COLLECTION' && oqe.oqe !== OQE_COLLECTIONS.FILLERS_COLLECTION) {
      const collectionType = getCollectionType(oqe?.additionalRequirements || '');
      let numberOfParents = 0
      const level4RelatedNumber = (level4Related?.length || 0)

      if(numberOfLayers>0){
        numberOfParents = numberOfLayers
      }
      else if(level4RelatedNumber > 0){
        numberOfParents = level4RelatedNumber
      }
      for (let nonFilersCollectionCounter = 1; nonFilersCollectionCounter <= numberOfParents; nonFilersCollectionCounter++) { //TODO joints payload
        const displayName: string = collectionType.length === 0 ? `Layer ${nonFilersCollectionCounter}` : collectionType === "JOINTS" ? oqe.relatedJointTitle || "" : `${collectionType} ${nonFilersCollectionCounter}`; //TODO determine LEAD joint collections
        payloadObj[index] = {
          id: {
            signatureId: 0,
            counter1: 0,
            counter2: nonFilersCollectionCounter,
            xrefSeq: ersDetails.sequence,
            xrefId: ersDetails.xref,
          },
          collectionName: oqe.oqe,
          displayName: displayName,
          name: 'ID ' + nonFilersCollectionCounter,
          value: displayName,
          oqeType: oqe.oqe,
        };
        index++;
      }
    }

    //Children collection oqes
    if (!(oqe.displayType === 'COLLECTION')) {
      const parentOqeName = getChildsParent(oqe.additionalRequirements) || ''; //TODO ask Wynn
      // console.log(parentOqeName, 'parentOqeName');
      const counter1 = parseInt(oqe.oqe.at(-1) || '1') || 1;
      const parentOQEObj = signatureNonStructuralFormCollections.find((oqe) => oqe.oqe === parentOqeName);
      // console.log(parentOQEObj, 'parentOQEObj');
      const collectionType = getCollectionType(parentOQEObj?.additionalRequirements || '');
      const collectionName = collectionType.length === 0 ? parentOqeName + '=)' + 'Layer ' + counter1 : collectionType === "JOINTS" ? parentOqeName + '=)' + oqe.relatedJointTitle || "" : parentOqeName + '=)' + 'STATION ' + counter1; //TODO determine LEAD joint collections

      payloadObj[index] = {
        id: {
          signatureId: 0,
          counter1: counter1,
          counter2: collectionIndex + 1,
          xrefSeq: ersDetails.sequence,
          xrefId: ersDetails.xref,
        },
        collectionName: collectionName,
        displayName: oqe.oqeDisplayname,
        name: oqe.oqe,
        value: oqe.value ? oqe.value.toUpperCase() : ' ',
        oqeType: 'CHILD',
      };
      index++;
      collectionIndex++;
      return;
    }
  });

  //PMO-1184 Drop 3 I do not think we need to be storing th weld layer # as an oqe anymore since we arent tracking the layer numbers
  // if (currentRouting === WELDINT_OR_FINAL) {
  //   payloadObj[index] = {
  //     id: {
  //       signatureId: 0,
  //       counter1: nonCollectionIndex + 1,
  //       xrefSeq: ersDetails.sequence,
  //       xrefId: ersDetails.xref,
  //     },
  //     collectionName: currentRouting,
  //     displayName: `Weld Layer ${currentLayer}`,
  //     name: 'WELD_LAYER',
  //     value: currentLayer ? currentLayer : '1',
  //     oqeType: NORMAL_OQE,
  //   };
  //   index++;
  //   nonCollectionIndex++;
  // }

  // if nqci or nqce we need to write thickness summary data as oqe
  if((currentRouting === NQCI ||  currentRouting === NQCE) && thicknessSummary){
    payloadObj[index] = generateThicknessSummaryOQE("OverallTotalT1", "Overall Total T1", thicknessSummary.overallTotal.T1Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("OverallTotalT2", "Overall Total T2", thicknessSummary.overallTotal.T2Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("OverallTotalT3", "Overall Total T3", thicknessSummary.overallTotal.T3Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;

    payloadObj[index] = generateThicknessSummaryOQE("HDPETotalT1", "HDPE Total T1", thicknessSummary.HDPETotal.T1Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("HDPETotalT2", "HDPE Total T2", thicknessSummary.HDPETotal.T2Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("HDPETotalT3", "HDPE Total T3", thicknessSummary.HDPETotal.T3Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;

    payloadObj[index] = generateThicknessSummaryOQE("PPCTotalT1", "PPC Total T1", thicknessSummary.PPCTotal.T1Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("PPCTotalT2", "PPC Total T2", thicknessSummary.PPCTotal.T2Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("PPCTotalT3", "PPC Total T3", thicknessSummary.PPCTotal.T3Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;

    payloadObj[index] = generateThicknessSummaryOQE("BeadTotalT1", "Bead Total T1", thicknessSummary.beadsTotal.T1Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("BeadTotalT2", "Bead Total T2", thicknessSummary.beadsTotal.T2Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
    payloadObj[index] = generateThicknessSummaryOQE("BeadTotalT3", "Bead Total T3", thicknessSummary.beadsTotal.T3Display, ersDetails, currentRouting, nonCollectionIndex); index++; nonCollectionIndex++;
  }

  return Object.values(payloadObj) as SignaturesOQES[];
}

function getSignType(sign: string) {
  if (sign === 'Sign') return 'S';
  if (sign === 'Kick') return 'K';
  if (sign === 'Partial') return 'Z';
  if (sign === 'Audit') return 'A';

  // console.log(sign, 'sss');
  return '';
}

const generateThicknessSummaryOQE = (name: string, label: string, value: string, ersDetails: ErsDetails, currentRouting: string, nonCollectionIndex: number) => {

  return {
    id: {
      signatureId: 0,
      counter1: nonCollectionIndex + 1,
      xrefSeq: ersDetails.sequence,
      xrefId: ersDetails.xref,
    },
    collectionName: currentRouting,
    displayName: label,
    name: name,
    value: value,
    oqeType: NORMAL_OQE,
  };
}

//PMO-1184 Drop 3 welder count oqe has been removed so this function will not be used anywhere
export const doesWelderCountMatch = (signatures: SignatureWithOQESAndFiller[], currentLayer: string, welderCount: string) => {
  let weldCount = '';

  const weldIntOrFinalLayerSignatures = signatures.filter(
    (sig) =>
      sig.signature.routingType === WELDINT_OR_FINAL &&
      sig.signature.subRoute == parseInt(currentLayer) && isGoodSign(sig.signature)
  );

  let sig;

  for (sig of weldIntOrFinalLayerSignatures) {
    // check the welder count in the oqes, and based on that determine if we can show the final sign for layer oqe

    if (sig.oqesCollection) {
      let oqe;
      for (oqe of sig.oqesCollection) {
        if (oqe.collectionName === WELDINT_OR_FINAL) {
          if (oqe.name === 'WELDER_COUNT') {
            weldCount = oqe.value;
          }
        }
      }
    }
  }

  // console.log(weldIntOrFinalLayerSignatures, 'weldIntOrFinalLayerSignatures');
  if (weldIntOrFinalLayerSignatures.length === 0) {
    // if there are no signs on this layer yet, there is nothing to compare to
    return true;
  } else if (weldCount !== welderCount) {
    return false;
  } else {
    return true;
  }
};

export const checkForRTPerformed = (signatures: SignatureWithOQESAndFiller[]) => {
  let rtFound = false;
  let i;
  for (i of signatures) {
    // if there is a good (not kicked) Sign or Prev for RTVIEWER, then we know RT has been performed
    if (i.signature.routingType === P1_RT_VIEWER && isGoodSign(i.signature)) {
      rtFound = true;
    }
  }
  return rtFound;
};

function getSubRoute(currentRouting: string, currentLayer: string): number | null {
  if (isLayeredRouting(currentRouting)) {
    return currentLayer ? parseInt(currentLayer) : null;
  } else {
    return null;
  }
}

export function generateNonStructuralOQEsPayload(
  signatureNonStructuralForm: RoutingTypeOqe[],
  signatureNonStructuralFormCollections: RoutingTypeOqe[],
  comment: string,
  ersDetails: ErsDetails,
  ersInfo: ErsInfo,
  userInfo: User,
  signatureType: string,
  correctiveSign: boolean,
  overallData: ERSOverallData[],
  numberOfLayers: number,
  processType: string,
  routingType: string,
  polyFirstLayer: string,
  stopLightStatus?: string | null,
  currentLayer?: string | null,
  pendingSignatures?: RoutingSignature[] | null,
  allSignatures?: SignatureWithOQESAndFiller[] | null,
  thicknessSummaryData?: PolySummaryThicknessData | null,
  leadInstallReqObj?: LeadInstallRequirements,
  level4Related?: RelatedXref[],
  multipleSignersData?: ValidateMultipleSignersResponse | null,
  weldProcs?: WeldProc[] | null,
  comments?: CardComment[] | null
): SignWithOQESRequestParams | string {
  //if string returned it is an error message
  const allSeqSignatures = allSignatures?.filter((item) => item.signature.xrefSeq === ersDetails.sequence) || [];

  let adminUpdatePrevsList: any = [];

  const exclusionInspection = !!leadInstallReqObj?.leadInstallReq?.exclusionInspPanelSide // true or false

  let signDetails = 'Regular'

  if (pendingSignatures && pendingSignatures.length > 0) {
    const pendingSignChangeNumber = pendingSignatures?.[0]?.changeNumber || 0;
    // const subRoute = pendingSignatures?.[0]?.subRoute || 0;

    // console.log('Pending Sign Change Number: ' + pendingSignChangeNumber); //Filter out based on the current routing and if it is a Pending.

    // const allPendingPrevs = allSeqSignatures?.filter(
    //   (signature) =>
    //     (((signature.signature.signType === 'P' || signature.signature.signType === 'K') && signature.signature.pending === 'P') ||
    //       ((signature.signature.signType === 'S' || signature.signature.signType === 'P') && signature.signature.kicked !== 'K')) &&
    //     (signature?.signature?.changeNumber || 0) > pendingSignChangeNumber
    // );

    pendingSignatures.forEach((pendingSig) => {

      // console.log(`Routing: ${pendingSig?.routingType} SubRoute: ${pendingSig?.subRoute}`);

      if ((pendingSig?.changeNumber || 0) > pendingSignChangeNumber ) {
        adminUpdatePrevsList.push({
          id: pendingSig.id,
          signType: pendingSig.signType,
          routingType: pendingSig.routingType,
          condition: 'NONE',
        });
      }
    });


  }


  const isJointButtWeld = getIsJointButtWeld(ersInfo);
  const currentRouting = overallData?.[0]?.currentRouting || '';

  if(currentRouting === P2_REFIT){ //P1 and P2
    signDetails = checkForRefitSignDetails(signatureNonStructuralForm)
  }

  let subRoute = getSubRoute(currentRouting, currentLayer || '');
  let specialCondition = 'NONE';
  signatureNonStructuralForm.concat(signatureNonStructuralFormCollections).forEach((oqe) => {
    //If Special Condition (from OQE DB table) field is not empty and not equal to "NONE" we need to assign this to stateTransitionCondition if needed.
    // For this case we check that the user selected YES in radio option, if so then set condition.
    //TODO: filter out kick signs except for special P1 case for RT VIEWER where oqe outside of KICKREASON appear and special condition SHOT_QUAL_SAT is needed.
    //       first noticed when trying to do standard kick on TACK routing and BUDDY_CHECK_REQUIRED special condition was activated.
    if (oqe.condition !== null && oqe.condition !== 'NONE' && (signatureType !== "Kick" || (signatureType === "Kick" && oqe.oqe === "SHOT_QUAL_SAT"))) {
      // console.log(`Special Condition Found for this routing. Special Condition=${oqe.condition}`);
      // console.log(oqe.value);
      if (oqe.value === 'YES') {
        specialCondition = oqe.condition;
      }
    }
  });

  if (signatureType !== 'Kick') {
    const finalOqe = signatureNonStructuralForm.find((oqe) => oqe.oqe === 'FINAL_LAYER');
    if (currentRouting === WELDINT_OR_FINAL) {
      if (finalOqe && finalOqe?.value === 'YES') {
        specialCondition = 'FINAL_LAYER_YES';
      }
      if (!finalOqe || finalOqe?.value === 'NO' || !finalOqe?.value) {
        specialCondition = 'FINAL_LAYER_NO';
      }
    }
    if (!finalOqe || (finalOqe?.value === 'NO' && processType === PROCESS_TYPES.P1)) {
      if (ersInfo.intermediate) {
        // if there is any value for intermediate, check on oqe
        let intInspValue = '';
        let oqe;
        for (oqe of signatureNonStructuralForm) {
          if (oqe.oqe === 'INT_INSPECTION') {
            intInspValue = oqe.value;
          }
        }
        if (intInspValue && intInspValue === 'YES') {
          specialCondition = 'INSPECTION_REQUIRED';
        }
      }
    }
    if(processType === PROCESS_TYPES.P1 && currentRouting === P1_FIT && ersInfo.jointType === "WB"){
      specialCondition = "WB";
    }
    if (processType === PROCESS_TYPES.P1 && currentRouting === P1_FINAL_LAYER_VT) {
      specialCondition = determineFinalVTTransition(allSignatures || [], allSeqSignatures, ersInfo, signatureNonStructuralForm);
    }
    //PMO-1184 Drop 3 need to check on criteria to see if final layer vt goes directly to sold or if it goes to records review
    if (processType === PROCESS_TYPES.P2 && currentRouting === P2_FINAL_LAYER_VT) {
      specialCondition = determineFinalVTTransitionForP2(allSignatures || [], weldProcs || [], comments || []);
    }
    if (currentRouting === P1_RT_VIEWER) {
      specialCondition = determineRtViewerTransition(allSeqSignatures || [], userInfo, ersInfo);
    }

    if (currentRouting === P1_RECORDS_REVIEW && processType === 'P1' && signatureType === 'Sign') {
      if (checkForRTPerformed(allSeqSignatures)) {
        specialCondition = 'RT_YES';
      } else {
        specialCondition = 'RT_NO';
      }
    }
    if (currentRouting === P1_RT_KICK_CORRECTED) {
      const { error, stateTransitionValue } = determineRtKickCorrectedTransition(allSeqSignatures, signatureNonStructuralForm);
      if (error) return error;
      specialCondition = stateTransitionValue;
    }
    if(currentRouting === POLY_LAYER || currentRouting === POLY_CHECK){
      const condition = getSpecialConditionsForPoly(allSeqSignatures, signatureType, stopLightStatus || "", currentRouting, subRoute || 0, signatureNonStructuralForm)
      if(condition){
        specialCondition = condition;
      }
    }
    if(currentRouting === PIP_TRADE_RTI_P1 || currentRouting === CAULK_JS_RTI_C4 || currentRouting === BURN_JS_RTI_B4){
      const remainingSigns = multipleSignersData?.remainingSignCount

      if (remainingSigns === "1") {
        if(exclusionInspection && (currentRouting === PIP_TRADE_RTI_P1 || currentRouting === BURN_JS_RTI_B4)){
          specialCondition = "FINAL_SIGN_PANEL"
        }
        else{
          specialCondition = "FINAL_SIGN"
        }
      }
      else if (remainingSigns !== "1") {
        specialCondition = "INTERIM_SIGN"
      }
    }
    //PMO-1184 Drop 3 - Special condition on REFIT where if either material 1 OR material 2 have new material selected as NO. We hit this condition and go to REFIT BASE MATERIAL 5XVT instead of FIT (applies to P1 and P2)
    //For P2 for now, may also need for P1 @TODO1184
    if(processType === PROCESS_TYPES.P2 && currentRouting === P2_REFIT){
      const jointPrevTacked  = signatureNonStructuralForm.find((oqe) => oqe.oqe === 'IS_THIS_REFIT');
      const newMaterialMemb1 = signatureNonStructuralForm.find((oqe) => oqe.oqe === 'NEW_MATERIAL_MEMBER1');
      const newMaterialMemb2 = signatureNonStructuralForm.find((oqe) => oqe.oqe === 'NEW_MATERIAL_MEMBER2');
      if ((jointPrevTacked && jointPrevTacked.value == "YES") && ((newMaterialMemb1 && newMaterialMemb1.value == "NO") || (newMaterialMemb2 && newMaterialMemb2.value == "NO"))) {
        specialCondition = NOT_NEW_MATERIAL
      }

    }
  } else { // else if it is a kick
    //PMO-1184 Drop 3 this check no longer applies to P2 because the kick will always go back to WELD ROOT
    //May need to also change for P1 once we see that process map @TODO1184
    //If on ROOT NDT and one of selected kick reasons is under welded (20,21)  We need to force special condition state transition to WELD ROOT
    //This needs to be done here and not in same area as KICK_TO_GRADE_A because we need the cpjSignOQEData map to know what are the selected KICK Reasons.
    if (processType === PROCESS_TYPES.P1 && currentRouting === P1_ROOT_NDT && checkForUnderWeldedKickReasons(signatureNonStructuralForm)) { // for P1
      specialCondition = KICK_TO_WELD_ROOT;
    }
    // if WB we want to kick back to consumable insert from tack
    if(processType === PROCESS_TYPES.P1 && currentRouting === P1_TACK && ersInfo.jointType === "WB"){
      specialCondition = "WB";
    }
    if(currentRouting === PIP_TRADE_RTI_P1 || currentRouting === CAULK_JS_RTI_C4 || currentRouting === BURN_JS_RTI_B4){
      const numberOfValidSigns = multipleSignersData?.currentValidSignCount
      if(numberOfValidSigns === "0"){
        if(processType === "LEADB4"){
          specialCondition = "KICK_TO_TFA";
        }
        else{
          specialCondition = "KICK_TO_ROASSIGN";
        }
      }
    }
    //If there is no exclusion value then we want to kick back to PIP TRADE RTI using this
    //special condition, if there is an exclusion value then we kick back to PIP IV
    if ((processType === PROCESS_TYPES.LEADP1 && currentRouting === PIP_VT_INSP_P1) || (processType === PROCESS_TYPES.LEADB4 && currentRouting === BURN_JS_VT_INSP)) {
      if (exclusionInspection) {
        specialCondition = "PANEL_EXCLUSION_YES"
      }
    }
    // PMO1184 drop 3 - removed this logic from transitioning, TACK kicks will always go back to FIT now regardless if there is a valid grade a signature
    // if (processType === PROCESS_TYPES.P2 && currentRouting === P2_TACK && gradeARequired(allSignatures || [])) {
    //   specialCondition = "KICK_TO_GRADE_A"
    // }
    // PMO-1184 Drop 3 stopped passing in the DO_NOT_CLEAR for P2 on weld intermediate or final layer since we want to kick all the way back to fit
    //TODO1184
    if (processType === PROCESS_TYPES.P1 && currentRouting === WELDINT_OR_FINAL) {
      specialCondition = "DO_NOT_CLEAR"
    }
    // PMO-1184 Drop 3 check to see if buddy check is required, if so kick to buddy check instead of tack
    if (currentRouting === P2_WELD_ROOT_LAYER){
      // Only kick to buddy check or tack if there are no partials on weld root layer. if partials exist then kick to stay on weld root layer
      if(!partialsOnRouteStep(P2_WELD_ROOT_LAYER, allSeqSignatures)){
        if(buddyCheckRequired(allSeqSignatures)){
          specialCondition = "KICK_TO_BUDDY"
        }
        else{
          specialCondition = "KICK_TO_TACK"
        }
      }
    }

  }

  const processTypeT = signatureNonStructuralForm.concat(signatureNonStructuralFormCollections)?.[0]?.processType || processType;
  const routingTypeT = signatureNonStructuralForm.concat(signatureNonStructuralFormCollections)?.[0]?.routingType || routingType;

  const attachments: Attachment[] = [];
  signatureNonStructuralForm.forEach((oqe) => {
    if (oqe.displayType === 'ATTACHMENT') {
      if (oqe.value && Object.values(oqe.value).length > 0) {
        const attachmentObjs = Object.values(oqe.value) as AttachmentOQEType[];
        attachmentObjs.forEach((att) => {
          if (att.file) {
            attachments.push({
              id: {
                xrefId: ersDetails.xref,
                attachmentId: 0,
              },
              attachment: null,
              attachmentBlob: att.blobContent,
              attachmentType: 'pdf', //TODO make sure to grab official file types example application/pdf
              badge: userInfo.badge,
              createdTime: null,
              securityType: 'Unclassified',
              username: userInfo.surname,
              xrefSeq: ersDetails.sequence,
              routingType: routingTypeT,
              processType: processTypeT,
              attachmentTitle: att.name,
              attachmentComment: att.description,
              attachmentFilename: att.file.name,
              status: 'ACTIVE',
              modifiedBadge: null,
              modifiedComment: null,
              modifiedTime: null,
            });
          }
        });
      }
    }
  });
  
  let payload: SignWithOQESRequestParams = {
    processType: processTypeT || '',
    condition: specialCondition || '', //P2 might need to add extra logic for other process types
    jointNumber: ersDetails.jointNum,
    hull: ersDetails.hull,
    routingSignatureRecord: {
      xrefId: ersDetails.xref,
      xrefSeq: ersDetails.sequence,
      signType: getSignType(signatureType),
      username: userInfo.userid,
      badge: userInfo.badge,
      routingType: routingTypeT || '',
      subRoute: subRoute,
      comments: comment,
      dateTime: null,
      id: null,
    },
    oqeCollections: generateOqesCollectionsForPayload(signatureNonStructuralForm, signatureNonStructuralFormCollections, routingTypeT, ersDetails, numberOfLayers, signatureType, currentLayer || '', processType, thicknessSummaryData, level4Related), //TODO
    attachmentOQEs: attachments,
    adminUpdatePrevsList: adminUpdatePrevsList,
    signDetails: signDetails,
    foremanCode: ersInfo.foremanCode,
    leadTrade: ersInfo.leadTrade,
    workOrder: ersDetails.Info.order,
    deptNumber: userInfo.departmentnumber,
    stopLightStatus: stopLightStatus, // this field only applies to POLY/LEAD
    correctiveSign: correctiveSign,
    exclusionInspection: exclusionInspection,
    lastModified: overallData?.[0]?.lastModified || '',
  };

  return payload;
}

// function will take in a routingType and all of the signatures and will tell you if there are any partials on that routing type
const partialsOnRouteStep = (routingType: string, signatures:SignatureWithOQESAndFiller[]) => {
  const partialSigns = signatures.filter((s) => s.signature.routingType === routingType && s.signature.signType === "Z")

  return partialSigns?.length>0
}

const buddyCheckRequired = (signatures:SignatureWithOQESAndFiller[]) => {
  // Get the latest good tack sign from the current sequence
  const tackSign = signatures.find((s) => s.signature.routingType === "TACK" && isGoodSign(s.signature))

  const buddyCheckOqe = tackSign?.oqesCollection?.find((o) => (o.name === "BUDDY_CHECK_REQUIRED"))

  return buddyCheckOqe?.value === "YES"
}

const checkForRefitSignDetails = (signatureNonStructuralForm: RoutingTypeOqe[]) => {
  let signDetails = "Regular"

  let isRefit = "";
  let newMaterialMemb1 = "";
  let newMaterialMemb2 = "";
  let vtMember1 = "";
  let vtMember2 = "";

  let oqe

  for (oqe of signatureNonStructuralForm) {
    if (oqe.oqe === "IS_THIS_REFIT") {
      isRefit = oqe.value;
    }
    else if (oqe.oqe === "NEW_MATERIAL_MEMBER1") {
      newMaterialMemb1 = oqe.value;
    }
    else if (oqe.oqe === "NEW_MATERIAL_MEMBER2") {
      newMaterialMemb2 = oqe.value;
    }
    else if (oqe.oqe === "5X_VT_PERF_MEMBER1") {
      vtMember1 = oqe.value;
    }
    else if (oqe.oqe === "5X_VT_PERF_MEMBER2") {
      vtMember2 = oqe.value;
    }
  }

  if (isRefit === "YES") {
    if (newMaterialMemb1 === "NO" || newMaterialMemb2 === "NO" ) {
      signDetails = "Refit Not New Material"
    }
    else if((newMaterialMemb1 === "YES" && vtMember1 === "N/A") || (newMaterialMemb2 === "YES" && vtMember2 === "N/A")){
      signDetails = "Refit New Material"
    }
  }

  return signDetails
}

const gradeARequired = (allSignatures: SignatureWithOQESAndFiller[]) => {

  const validGradeASign = allSignatures.filter(
      s =>
          s.signature.routingType === P2_GRADE_A &&
          isGoodSign(s.signature)
  );

  if (validGradeASign.length > 0) {
    // console.log("Valid Grade A Sign found");
    // console.log(JSON.stringify(validGradeASign));
    return true;
  } else {
    console.log("No Valid Grade A Signatures found");
    return false;
  }
};

export function getUpdatedSequence(seq: string) {
  const nextSequenceI = parseInt(seq) + 1;

  const updatedSeq = nextSequenceI < 10 ? `0${nextSequenceI.toString()}` : nextSequenceI.toString();

  return updatedSeq;
}

const setTransitionBasedOnFinalDisp = (cpjSignatures: SignatureWithOQESAndFiller[]) => {
  //new req as of 3/16/23 check on RT VIEWER final disp, if B, skip to RT VIEWER, if not go to RT SHOOTER

  const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures);

  if (finalDispValue && finalDispValue === 'B') {
    return 'RT_VIEWER';
  } else {
    return 'RT_SHOOTER';
  }
};

export function isGoodSign (signature: RoutingSignature | AccordionRoutingSignature){
  //PMO-1184 Drop 3 Needed to expand to a new function to see if it is a good sign for weld int or final.
  //This now will include partials for WELD I/F
  if(signature.routingType===WELDINT_OR_FINAL){
    return ((signature.signType === 'P' || signature.signType === 'S' || signature.signType === 'Z') && signature.kicked !== 'K')
  }
  else{
    return ((signature.signType === 'P' || signature.signType === 'S') && signature.kicked !== 'K')
  }
}

export const determineLayerType = (signatures:AccordionRoutingSignature[], layer: number) => {
  const currentLayerValidSigns = signatures.filter((s) => s.subRoute === layer)

  //For these signs, the FINAL_LAYER question should match up consistently across the layer
  //ex sign one has FINAL_LAYER = NO and is a partial, sign two has FINAL_LAYER = NO and is SAT.
  //if the user tried signing one with NO and other with YES they would have gotten an error
  //therefore, in this section of code we can just grab the first in the list and check that OQE, since they
  //should all be the same

  const firstSign = currentLayerValidSigns.at(0);

  const finalLayerOqe = firstSign?.oqesCollection.find((oqe) => oqe.name === "FINAL_LAYER")

  if(finalLayerOqe && finalLayerOqe.value==="YES"){
    return "Final"
  }
  else{
    return "Intermediate"
  }
}

// Added a seperate function for when we just want to pass in a single signature and see if its Intermediate or Final. This is used in AUE drawer
export const determineLayerTypeOneSignature = (signature:AccordionRoutingSignature) => {
  //For these signs, the FINAL_LAYER question should match up consistently across the layer
  //ex sign one has FINAL_LAYER = NO and is a partial, sign two has FINAL_LAYER = NO and is SAT.
  //if the user tried signing one with NO and other with YES they would have gotten an error
  //therefore, in this section of code we can just grab the first in the list and check that OQE, since they
  //should all be the same

  const finalLayerOqe = signature?.oqesCollection.find((oqe) => oqe.name === "FINAL_LAYER")

  if(finalLayerOqe && finalLayerOqe.value==="YES"){
    return "Final"
  }
  else{
    return "Intermediate"
  }
}

export function getProcessTypeNextJob(processType: string, sequence: string, isCutChit?: boolean){

  if(isCutChit){
    if(processType === PROCESS_TYPES.P1){
      return P1_REFIT
    }
    if(processType === PROCESS_TYPES.P2){
      return P2_REFIT
    }
    if(processType === PROCESS_TYPES.POLY){
      return POLY_PRE
    }
    if(processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI){
      return NON_WELD
    }
  }
  else{
    if(processType === PROCESS_TYPES.P1 && sequence === "01"){
      return P1_FIT
    }
    if(processType === PROCESS_TYPES.P1 && sequence !== "01"){
      return P1_REFIT
    }
    if(processType === PROCESS_TYPES.P2 && sequence === "01"){
      return P2_FIT
    }
    if(processType === PROCESS_TYPES.P2 && sequence !== "01"){
      return P2_REFIT
    }
    if(processType === PROCESS_TYPES.POLY){
      return POLY_PRE
    }
    if(processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI){
      return NON_WELD
    }
  }


  return "Unknown"
}

// gta used on all steps
const gtaUsedOnAllSteps = (cpjSignatures: SignatureWithOQESAndFiller[]) => {
  let gtaUsedOnAll = true;

  const goodWeldProcessSignatures = cpjSignatures.filter(
    (s) =>
      (s.signature.routingType === WELDINT_OR_FINAL || s.signature.routingType === P1_TACK || s.signature.routingType === P1_WELDROOT) && isGoodSign(s.signature)
  );

  let sig;

  for (sig of goodWeldProcessSignatures) {
    let nonGtaFound = false;
    const oqes = sig.oqesCollection;
    let oqe;
    for (oqe of oqes) {
      if (oqe.name && oqe.name === 'WELD_PROCESS') {
        // if we find a non gta value on a weld process oqe, set the flag to true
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

  //console.log("GTA used on all steps " + gtaUsedOnAll)
  return gtaUsedOnAll;
};

export const checkForFinalSignoffError = (processType: string, routingType: string, signType: string, ersRoutings: Routing[]) => {

  if (signType === "Sign" && poly(processType) && routingType === NQCE //Only check on NQCE for POLY
      && (ersRoutings.length === 1 && ersRoutings[0].operation !== POLY_FINAL_ERS_ROUTING || ersRoutings.length > 1)) {  //Either one routing and not NON WELD or more than one ERS routing found
    return true;
  }

  return false;
};

// check for heat treated off of final layer vt oqe = N
// check for cryogenic material off of final layer vt oqe = N
const heatTreatedOrCryogenicMat = (cpjSignatures: SignatureWithOQESAndFiller[]) => {
  let heatTreatedOrCryogenic = false;

  const goodFinalVTSignatures = cpjSignatures.filter(
    (s) => s.signature.routingType === P1_FINAL_LAYER_VT && isGoodSign(s.signature)
  );

  let sig;

  for (sig of goodFinalVTSignatures) {
    const oqes = sig.oqesCollection;
    let oqe;
    for (oqe of oqes) {
      if ((oqe.name && oqe.name === 'HEAT_TREATED') || (oqe.name && oqe.name === 'CRYOGENIC_MATERIAL')) {
        // if we find a heat treated or cryogenic value that is Y, set it to true
        //console.log("oqe value is " + oqe.value)
        if (oqe.value && oqe.value.toUpperCase() === 'YES') {
          heatTreatedOrCryogenic = true;
          //console.log("HEAT_TREATED or CRYOGENIC_MATERIAL true")
          break;
        }
      }
    }
  }

  return heatTreatedOrCryogenic;
};

// check that welder is EB (Badge # does not begin with an ‘8’)
const isEbWelder = (userInfo: User) => {
  const badge = userInfo.badge;

  if (!badge.startsWith('8')) {
    //console.log("IS EB Welder")
    return true;
  } else {
    //console.log("IS not EB Welder")
    return false;
  }
};

// weld performed at EB (Lead Trade begins with 1-9)
const isEbWeld = (infoCPJDetails: ErsInfo) => {
  const leadTrade = infoCPJDetails.leadTrade;

  if (
    leadTrade.startsWith('1') ||
    leadTrade.startsWith('2') ||
    leadTrade.startsWith('3') ||
    leadTrade.startsWith('4') ||
    leadTrade.startsWith('5') ||
    leadTrade.startsWith('6') ||
    leadTrade.startsWith('7') ||
    leadTrade.startsWith('8') ||
    leadTrade.startsWith('9')
  ) {
    //console.log("IS EB Weld")
    return true;
  } else {
    //console.log("IS not EB Weld")
    return false;
  }
};

export const determineRtViewerTransition = (cpjSignatures: SignatureWithOQESAndFiller[], userInfo: User, infoCPJDetails: ErsInfo) => {
  let condition = 'FINAL PT MT';
  const specialConditions = getSpecialConditions(infoCPJDetails);

  // CONDITIONS FOR QAR transition

  // GTA is used on all steps (weld i/f, tack, and weld root)

  // check for heat treated off of final layer vt oqe = N

  // check for cryogenic material off of final layer vt oqe = N

  // check that welder is EB (Badge # does not begin with an ‘8’)

  // weld performed at EB (Lead Trade begins with 1-9)

  // not opto joint

  // ELSE transition to FINAL PT/MT INSP
  //console.log("OPTO?? " + specialConditions.opto())
  if (gtaUsedOnAllSteps(cpjSignatures) && !heatTreatedOrCryogenicMat(cpjSignatures) && isEbWelder(userInfo) && isEbWeld(infoCPJDetails) && !specialConditions.opto()) {
    condition = P1_RECORDS_REVIEW;
  }

  return condition;
};

export const determineFinalVTTransitionForP2 = (cpjSignatures: SignatureWithOQESAndFiller[], weldProcs: WeldProc[], comments: CardComment[]) => {
  // a.	Goes to “RECORDS REVIEW” routing when all of the following are met (record is not completed and the CPJ status field will not equal “SOLD” if “RECORDS REVIEW” routing:
  //     i.	SAT signature.
  //     ii.Comments exist against the record, KICK signatures, or manually added weld technique sheets.

  const anyKickSignatures = cpjSignatures.filter((s) => s?.signature?.signType === "K")
  //M for manually added and selected weld proc. X for manually added but not selected weld proc
  const anyManualWeldProcs = weldProcs.filter((p) => p.wp_selected === "M" || p.wp_selected === "X")

  // If any of these 3 are true then we need a records review, return condition "REVIEW"
  if(comments.length > 0 || anyKickSignatures.length > 0 || anyManualWeldProcs.length > 0){
    return "REVIEW"
  }

  // Else return condition "SOLD" so we can get the xref to complete and sold status
  return "SOLD"
}


//CGOLDM-2204 - Function added for specific use in AUR and CC for P1 Final Layer VT transition logic.  This needs to always be in sync with standard sign transtion logic fucntion "determineFinalVTTransition"
export const determineFinalVTTransition = (cpjSignatures: SignatureWithOQESAndFiller[], allSeqSignatures: SignatureWithOQESAndFiller[], ersInfo: ErsInfo, oqes: RoutingTypeOqe[], oqeCollectionReworkOrCut?: SignaturesOQES[]) => {
  let determine60Degree = false;
  //let determineRepairWelding = false
  let determineGtaUsed = false;

  let specialCondition: string = '';

  const specialConditions = getSpecialConditions(ersInfo);

  if (specialConditions.getRTType() === 'NOTRT') {
    specialCondition = 'FINAL_PT_MT';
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
          specialCondition = 'RECORDS_REVIEW';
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

      if (oqes || oqeCollectionReworkOrCut) {

        // in the case of Cut Chit and AUR the oqes will be passed in
        let ptOqe

        if(oqeCollectionReworkOrCut){
          ptOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'ACCESSIBLE_FOR_PT');
        }
        else{
          ptOqe = oqes.find((oqe) => oqe.oqe === 'ACCESSIBLE_FOR_PT');
        }


        if (ptOqe && ptOqe.value === 'YES') {
          specialCondition = 'FINAL_PT_MT';
        } else if (ptOqe && ptOqe.value === 'NO') {
          //new req as of 3/16/23 check on RT VIEWER final disp, if B, skip to RT VIEWER, if not go to RT SHOOTER

          specialCondition = setTransitionBasedOnFinalDisp(cpjSignatures);

          // const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures)

          // if(finalDispValue && finalDispValue === "B"){
          //   specialCondition = "RT_VIEWER"
          // }
          // else{
          //   specialCondition = "RT_SHOOTER"
          // }
        }
      }
    } else {
      //new req as of 3/16/23 check on RT VIEWER final disp, if B, skip to RT VIEWER, if not go to RT SHOOTER

      specialCondition = setTransitionBasedOnFinalDisp(cpjSignatures);

      // const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures)

      // if(finalDispValue && finalDispValue === "B"){
      //   specialCondition = "RT_VIEWER"
      // }
      // else{
      //   specialCondition = "RT_SHOOTER"
      // }
    }
  }

  //REPAIR WELDING SECTION REMOVED PER UPDATED REQUIREMENTS 5/8/23, see UAT-2319 in jira for reference
  // if (determineRepairWelding) {
  //    //console.log("DETERMINING IF REPAIR WELDING WAS PERFORMED")
  //   if (rtKickRepairWelding(cpjSignatures, allSeqSignatures, xrefSequence)) {
  //     //console.log("REPAIR WELDING PERFORMED YES")
  //     // IF WE DETERMINE THAT THE YES/NO RT QUESTION IS GOING TO DETERMINE OUR TRANSITIONING, SET TRANSITION TO "CHECK_RT_REPAIR_OQES" AND WE WILL CHECK LATER IN EXECUTESIGN

  //     if (oqes) { // in the case of Cut Chit and AUR the oqes will be passed in
  //       const rtRepairOqe = oqes.find(oqe => oqe.name === "RT_REPAIR_20_MIN")

  //       if (rtRepairOqe && rtRepairOqe.value === "YES") {
  //         specialCondition = "FINAL_PT_MT";

  //       }
  //       else if (rtRepairOqe && rtRepairOqe.value === "NO") {

  //         const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures)

  //         if(finalDispValue && finalDispValue === "B"){
  //           specialCondition = "RT_VIEWER";
  //         }
  //         else{
  //           specialCondition = "RT_SHOOTER";
  //         }
  //       }
  //     }
  //   }
  //   else {
  //     //console.log("REPAIR WELDING PERFORMED NO")

  //     const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures)

  //     //console.log("FINAL DISP VALUE " + finalDispValue)

  //     if(finalDispValue && finalDispValue === "B"){
  //       specialCondition = "RT_VIEWER";
  //     }
  //     else{
  //       specialCondition = "RT_SHOOTER";
  //     }
  //   }
  // }

  return specialCondition;
};

function checkPolyFinalLayerOqe (signatureNonStructuralForm: RoutingTypeOqe[]) : string | null{
  let derivedCondition = null

  const finalLayerOqe = signatureNonStructuralForm.find((oqe) => oqe.oqe === "LAST_LAYER")
  if(finalLayerOqe){
    if (finalLayerOqe.value === "YES") {
      derivedCondition = "FINAL_LAYER=YES";
    }
    else if (finalLayerOqe.value === "NO") {
      derivedCondition = "FINAL_LAYER=NO";
    }
  }

  return derivedCondition
}

function getSpecialConditionsForPoly (cpjSignatures: SignatureWithOQESAndFiller[], signatureType: string, stopLightStatus: string, routingType: string, subRoute: number, signatureNonStructuralForm: RoutingTypeOqe[]) : string | null  {

  let derivedCondition = null;

  if (signatureType === "Sign" || signatureType === "SAT") {
    if (routingType === POLY_LAYER) {
      if (stopLightStatus === "RED") {
        derivedCondition = "RED";
      }
      else if (stopLightStatus === "YELLOW") {

        const modulusThree = (subRoute - 1) % 3;

        if (subRoute === 1 || (modulusThree === 0)) {
          derivedCondition = "YELLOW";
        }
        else{
          derivedCondition = checkPolyFinalLayerOqe(signatureNonStructuralForm)
        }
      }
      else if(stopLightStatus === "GREEN" ){
        derivedCondition = checkPolyFinalLayerOqe(signatureNonStructuralForm)
      }
    }

    //If on Supervisor Layer Check routing we will need to find the matching Layer installation sign to determine final layer yes or no oqe
    else if (routingType === "PLY CHECK") {

      //Given all the signatures filter out the Install Layer that matches this supervisor check layer.

      const matchingPolyLayerSignature = cpjSignatures.filter(
          s => (isGoodSign(s.signature) && s.signature.routingType === POLY_LAYER && s.signature.subRoute == subRoute)
      );
      let lastLayerOQE = matchingPolyLayerSignature[0] ? matchingPolyLayerSignature[0].oqesCollection.find(oqe => oqe.name.trim() === "LAST_LAYER") : null;

      if (lastLayerOQE) {
        if (lastLayerOQE.value === "YES") { (derivedCondition = "FINAL_LAYER=YES") };
      }

    }
  }

  return derivedCondition;
}

export const convertRoutingNameToDesktop = (routingName: string, processType: string) => {
  let nineCharacterRoutingName = routingName;

  switch (processType) {
    case PROCESS_TYPES.P2:
      switch (routingName) {
        case P2_REFIT_BASE_MAT_5X_VT:
          nineCharacterRoutingName = `REFITBM5X`;
          break;
        case P2_BASE_MAT_WELD_BUILD_UP:
          nineCharacterRoutingName = `BMWELDBUP`;
          break;
        case P2_ROOT_LAYER_5XVT:
          nineCharacterRoutingName = `ROOT 5XVT`;
          break;
        case BUDDYCHECK:
          nineCharacterRoutingName = `BUDDY CHK`;
          break;
        case P2_PRETACK:
          nineCharacterRoutingName = `PRE TK I`;
          break;
        case P2_POSTTACK:
          nineCharacterRoutingName = `POST TK I`;
          break;
        case P2_ROOT_UNSAT_CORRECTED:
          nineCharacterRoutingName = `ROOT FIX`;
          break;
        case P2_UNSAT_CORRECTED:
          nineCharacterRoutingName = `FINAL FIX`;
          break;
        case WELDINT_OR_FINAL:
          nineCharacterRoutingName = `WELD I/F`;
          break;
        case P2_WELD_ROOT_LAYER:
          nineCharacterRoutingName = `WELD ROOT`;
          break;
        case P2_FINAL_LAYER_VT:
          nineCharacterRoutingName = `FINAL VT`;
          break;
        case P2_RECORDS_REVIEW:
          nineCharacterRoutingName = `RECORDS`;
          break;
        default:
          // console.log("Default, no matches so return value passed in.")
          break;
      }
      break;
    case PROCESS_TYPES.LEADF1:
      switch (routingName) {
        case SHEET_FAB_RTI_F1:
          nineCharacterRoutingName = `FABTRADE`;
          break;
        case SHEET_FAB_VT_INSP_F1:
          nineCharacterRoutingName = `FABINSP`;
          break;
        case QA_NQC_REVIEW_F1:
          nineCharacterRoutingName = `REVJT`;
          break;
      }
      break;
    case PROCESS_TYPES.LEADP1:
      switch (routingName) {
        case PIP_SCRIBE_LINE_INSP_P1:
          nineCharacterRoutingName = `PIPINSPSL`;
          break;
        case ROASSIGN:
          nineCharacterRoutingName = `OPERASGN`;
          break;
        case PIP_TRADE_RTI_P1:
          nineCharacterRoutingName = `PIPTRADE`;
          break;
        case PIP_VT_INSP_P1:
          nineCharacterRoutingName = `PIPINSP1`;
          break;
        case PIP_UT_INSP_P1:
          nineCharacterRoutingName = `PIPINSP2`;
          break;
        case PIP_IV_INSP_P1:
          nineCharacterRoutingName = `PIPIVINSP`;
          break;
      }
      break;
    case PROCESS_TYPES.LEADL3:
      switch (routingName) {
        case SHT_LAND_RTI_L3:
          nineCharacterRoutingName = `INSTLTRD`;
          break;
        case SHT_LAND_VT_INSP_L3:
          nineCharacterRoutingName = `INSTLINSP`;
          break;
        case QA_NQC_REVIEW_L3:
          nineCharacterRoutingName = `REVJT`;
          break;
      }
      break;
    case PROCESS_TYPES.LEADC4:
      switch (routingName) {
        case CAULK_JS_NQI_FA_C4:
          nineCharacterRoutingName = `CAULKINSP`;
          break;
        case ROASSIGN:
          nineCharacterRoutingName = `OPERASGN`;
          break;
        case CAULK_JS_RTI_C4:
          nineCharacterRoutingName = `CAULKRDY`;
          break;
        case CAULK_JS_VT_INSP_C4_F4:
          nineCharacterRoutingName = `CAULKINSP`;
          break;
        case QA_NQC_REVIEW_C4:
          nineCharacterRoutingName = `REVJT`;
          break;
      }
      break;
    case PROCESS_TYPES.LEADF4:
      switch (routingName) {
        case CAULK_JS_VT_INSP_F4:
          nineCharacterRoutingName = `CAULKINSP`;
          break;
        case QA_NQC_REVIEW_F4:
          nineCharacterRoutingName = `REVJT`;
          break;
      }
      break;
    case PROCESS_TYPES.LEADB4:
      switch (routingName) {
        case ROASSIGN:
          nineCharacterRoutingName = `OPERASGN`;
          break;
        case BURN_JS_TFA_B4:
          nineCharacterRoutingName = `BURNTRD`;
          break;
        case BURN_JS_RTI_B4:
          nineCharacterRoutingName = `BURNRDY`;
          break;
        case BURN_JS_UT_INSP_B4:
          nineCharacterRoutingName = `BURNINSP`;
          break;
        case QA_NQC_REVIEW_B4:
          nineCharacterRoutingName = `REVJT`;
          break;
        case BURN_JS_IV_INSP:
          nineCharacterRoutingName = `BRNIVINSP`;
          break;
        case BURN_JS_VT_INSP:
          nineCharacterRoutingName = `BRNVTINSP`;
          break;
      }
      break;
    case PROCESS_TYPES.LEADL6:
      switch (routingName) {
        case FINAL_DMG_RTI_L6:
          nineCharacterRoutingName = `DMGTRADE`;
          break;
        case FINAL_DMG_VT_INSP_L6:
          nineCharacterRoutingName = `DMGINSP`;
          break;
        case QA_NQC_REVIEW_L6:
          nineCharacterRoutingName = `REVJT`;
          break;
      }
      break;
    case PROCESS_TYPES.P1:
      switch (routingName) {
        case P1_CONSUMABLE_INSERT:
          nineCharacterRoutingName = `CONS INS`;
          break;
        case P1_PRETACK:
          nineCharacterRoutingName = `PRE TK I`;
          break;
        case P1_POSTTACK:
          nineCharacterRoutingName = `POST TK I`;
          break;
        case BUDDYCHECK:
          nineCharacterRoutingName = `BUDDY CHK`;
          break;
        case P1_ROOT_KICK_CORRECTED:
          nineCharacterRoutingName = `ROOT FIX`;
          break;
        case WELDINT_OR_FINAL:
          nineCharacterRoutingName = `WELD I/F`;
          break;
        case P1_INT_LAYER_INSPECTION:
          nineCharacterRoutingName = `I/F INSP`;
          break;
        case P1_INT_KICK_CORRECTED:
          nineCharacterRoutingName = `I/F INSPK`;
          break;
        case P1_FINAL_LAYER_VT:
          nineCharacterRoutingName = `FINAL VT`;
          break;
        case P1_FVT_KICK_CORRECTED:
          nineCharacterRoutingName = `FINAL FIX`;
          break;
        case P1_RT_SHOOTER:
          nineCharacterRoutingName = `RT SHOOT`;
          break;
        case P1_RT_KICK_CORRECTED:
          nineCharacterRoutingName = `RT KICK`;
          break;
        case P1_RT_KICK_5XVT:
          nineCharacterRoutingName = `RT 5XVT`;
          break;
        case P1_FINAL_PT_MT_INSP:
          nineCharacterRoutingName = `FIN INSP`;
          break;
        case P1_PT_MT_KICK_CORRECTED:
          nineCharacterRoutingName = `PTMT KICK`;
          break;
        case P1_RECORDS_REVIEW:
          nineCharacterRoutingName = `RECORDS`;
          break;
        case P1_FILE_RT_FILM_PACKS:
          nineCharacterRoutingName = `RTFILE`;
          break;
      }
      break;
    case (PROCESS_TYPES.FLEXHOSE || PROCESS_TYPES.FLEXHOSEI):
      switch (routingName) {
        case NON_WELD:
          nineCharacterRoutingName = `NONWELD`;
          break;
        case NON_WELD_INSPECTION:
          nineCharacterRoutingName = `NOWLDINSP`;
          break;
        case QA_NQC_REVIEW_FLEX_HOSE:
          nineCharacterRoutingName = `REVIEW`;
          break;
      }
      break;
    default:
      break;
  }
  return nineCharacterRoutingName;
};

interface KickCorrectedTransitionType {
  stateTransitionValue: string;
  error: string | null;
}

export const determineRtKickCorrectedTransition = (cpjSignatures: SignatureWithOQESAndFiller[], oqeCollections: RoutingTypeOqe[], oqeCollectionReworkOrCut?: SignaturesOQES[]): KickCorrectedTransitionType => {
  const finalDispOqeValue = getFinalDispKickedRtViewer(cpjSignatures);

  let stateTransitionValue = '';
  let error = null;

  if (finalDispOqeValue === 'B') {
    let baseMatIndicationNFOqe
    let allowableIndicationSatOqe
    let dispBRepairWeldingRequiredOqe

    if(oqeCollectionReworkOrCut){
      baseMatIndicationNFOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'BASE_MAT_INDICATION_NOT_FOUND');
      allowableIndicationSatOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'ALLOWABLE_INDICATION_SAT');
      dispBRepairWeldingRequiredOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'REPAIR_WELDING_REQ_DISP_B');
    }
    else{
      baseMatIndicationNFOqe = oqeCollections.find((oqe) => oqe.oqe === 'BASE_MAT_INDICATION_NOT_FOUND');
      allowableIndicationSatOqe = oqeCollections.find((oqe) => oqe.oqe === 'ALLOWABLE_INDICATION_SAT');
      dispBRepairWeldingRequiredOqe = oqeCollections.find((oqe) => oqe.oqe === 'REPAIR_WELDING_REQ_DISP_B');
    }


    if (baseMatIndicationNFOqe && baseMatIndicationNFOqe.value === 'NO') {
      stateTransitionValue = 'RT_SHOOTER';
    } else if (baseMatIndicationNFOqe && baseMatIndicationNFOqe.value === 'YES' && allowableIndicationSatOqe && allowableIndicationSatOqe.value === 'YES') {
      stateTransitionValue = 'RT_VIEWER';
    } else if (allowableIndicationSatOqe && allowableIndicationSatOqe.value === 'NO' && dispBRepairWeldingRequiredOqe && dispBRepairWeldingRequiredOqe.value === 'YES') {
      stateTransitionValue = 'RT_KICK_5XVT';
    } else if (allowableIndicationSatOqe && allowableIndicationSatOqe.value === 'NO' && dispBRepairWeldingRequiredOqe && dispBRepairWeldingRequiredOqe.value === 'NO') {
      stateTransitionValue = 'FINAL_LAYER_VT';
    }
  } else if (finalDispOqeValue === 'R' || finalDispOqeValue === 'V') {

    let blendRequiredOqe
    let blendCompleteOqe
    let removeIndicationsOqe
    let additionalWeldingOqe
    let repairWeldingRequiredOqe

    if(oqeCollectionReworkOrCut){
      blendRequiredOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'BLEND_REQUIRED');
      blendCompleteOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'BLEND_COMPLETE');
      removeIndicationsOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'REMOVE_INDICATIONS');
      additionalWeldingOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'ADDT_WELDING_REQ');
      repairWeldingRequiredOqe = oqeCollectionReworkOrCut.find((oqe) => oqe.name === 'REPAIR_WELDING_REQ');
    }
    else{
      blendRequiredOqe = oqeCollections.find((oqe) => oqe.oqe === 'BLEND_REQUIRED');
      blendCompleteOqe = oqeCollections.find((oqe) => oqe.oqe === 'BLEND_COMPLETE');
      removeIndicationsOqe = oqeCollections.find((oqe) => oqe.oqe === 'REMOVE_INDICATIONS');
      additionalWeldingOqe = oqeCollections.find((oqe) => oqe.oqe === 'ADDT_WELDING_REQ');
      repairWeldingRequiredOqe = oqeCollections.find((oqe) => oqe.oqe === 'REPAIR_WELDING_REQ');
    }




    if (blendRequiredOqe && blendRequiredOqe.value === 'YES' && blendCompleteOqe && blendCompleteOqe.value === 'YES') {
      stateTransitionValue = 'FINAL_LAYER_VT';
    }
    // In this case if blend complete is NO, then we cannot allow a signoff, returning the string ERROR_BLEND_COMPLETE_NO so that in SignatureContentP1 we can add an error message
    else if (blendRequiredOqe && blendRequiredOqe.value === 'YES' && blendCompleteOqe && blendCompleteOqe.value === 'NO') {
      //error = 'If blend is required, you cannot sign off until blend is complete.'; //moving this to signRoutingStepDrawer validation area, commented out since its an else if and dont want to break existing logic 7/1/24
    } else if (blendRequiredOqe && blendRequiredOqe.value === 'NO') {
      if (removeIndicationsOqe && removeIndicationsOqe.value === 'YES') {
        if (repairWeldingRequiredOqe && repairWeldingRequiredOqe.value === 'YES') {
          stateTransitionValue = 'RT_KICK_5XVT';
        } else if (repairWeldingRequiredOqe && repairWeldingRequiredOqe.value === 'NO') {
          stateTransitionValue = 'FINAL_LAYER_VT';
        }
      } else if (removeIndicationsOqe && removeIndicationsOqe.value === 'NO') {
        if (additionalWeldingOqe && additionalWeldingOqe.value === 'YES') {
          stateTransitionValue = 'WELD_IF';
        }
        // In this scenario, we stay on this routing because the user has to sign and then must perform a CUT CHIT
        else if (additionalWeldingOqe && additionalWeldingOqe.value === 'NO') {
          stateTransitionValue = 'RT_KICK_REWORK';
        }
      }
    }
  }

  return { stateTransitionValue: stateTransitionValue, error: error };
};

//Function for special kick on ROOT NDT of P2.  If any of the Under Welded Kick Reasons is valid then return true
export function checkForUnderWeldedKickReasons(oqeCollections: RoutingTypeOqe[]) {
  let underWeldedKickReason = false;

  if (oqeCollections) {
    console.log(oqeCollections);

    oqeCollections.forEach((oqeRecord) => {
      //If there is a value then get the first 2 char code values and trim just in case
      const kickReasonCode = oqeRecord.value && oqeRecord.value.substring(0, 2).trim();

      console.log(`NAME: ${oqeRecord.oqe} VALUE: ${oqeRecord.value} CODE: ${kickReasonCode}`);
      //At least one of the 2 user selected Kick Reasons was 20,21
      if (kickReasonCode === '20' || kickReasonCode === '21') {
        underWeldedKickReason = true;
        console.log(`Under Welded Kick Reason was selected, go to WELD ROOT LAYER.  Reason code: ${kickReasonCode}`);
      }
    });
  }

  return underWeldedKickReason;
}

// CGOLDM-2127 get number of Stations for P1 NN from RT SHOOTER routing.  Use for RT Viewer collections oqe processing.
export const getNumberOfStations = (signatures: SignatureWithOQESAndFiller[]) => {
  const validRTShooterSigns = signatures.filter((s) => s.signature.routingType === P1_RT_SHOOTER && isGoodSign(s.signature));

  //If there are more than one valid RT Shooter routings we only want to get the value of the last good sign per criteria rules
  // const lastValidSignIndex = validRTShooterSigns && (validRTShooterSigns.length > 0) ? (validRTShooterSigns.length - 1) : 0;

  const oqes = validRTShooterSigns && validRTShooterSigns.length > 0 && validRTShooterSigns[validRTShooterSigns.length - 1].oqesCollection;

  const numberOfStationsOQE = oqes && oqes.filter((o) => o.name === 'NUM_STATIONS');
  // console.log("Number of Stations: " + numberOfStations)

  return numberOfStationsOQE ? (numberOfStationsOQE?.[0]?.value && parseInt(numberOfStationsOQE?.[0]?.value)) || 0 : 0;
};

export function isCommentRequiredBasedOnOtherKick(oqes: RoutingTypeOqe[]) {
  return oqes.some((oqe) => oqe.oqe.startsWith(KICK_IDENTIFIER) && (oqe.value as string | undefined)?.toUpperCase().includes('OTHER'));
}

export function isCommentRequiredBasedOnOtherKickOqe(currentOqe:RoutingTypeOqe) {
  return !!(currentOqe.oqe.startsWith(KICK_IDENTIFIER) && (currentOqe.value as string | undefined)?.toUpperCase().includes('OTHER'));
}

export function deriveSignTypeCorrective (currentRouting: string, signatures: SignatureWithOQESAndFiller[], correctiveSign: boolean) {
  if(correctiveSign){
    // get the latest pending kick, that will be the signature we are pulling oqes from for the sign drawer
    const pendingKickSignatures = signatures.filter((s) => s.signature.routingType === currentRouting && s.signature.pending === 'P')

    // we did not do any sorting here, when we get previous oqes in another function we are just getting the
    // sign at index 0. so we are relying on the sorting from the web service that gets the signatures
    const pendingSign = pendingKickSignatures.at(0)

    const changeNum = pendingSign?.signature.changeNumber
    // get the latest sign with the same change number as the pending kick, and determine what type of sign it is "S,P,or Z"
    const signaturesWithSameChangeNumber = signatures.filter((s) => s.signature.changeNumber === changeNum && s.signature.kicked === 'K')

    // puts the latest sign at the top of the list
    signaturesWithSameChangeNumber.sort((a, b) => b.signature.id - a.signature.id)

    // from that sign we want to grab the sign type

    const latestSign = signaturesWithSameChangeNumber.at(0)

    return latestSign?.signature.signType
  }
  else{
    return ''
  }
}

export function updateDropdownOptionsBasedOnConditions(additionalReqsObj: any, specialConditions: SpecialConditionsP1Type, parentOQEsValues: Map<string, string>, fieldObj: RoutingTypeOqe, originalList:string[]) {
  let optionsList: string[] = originalList;

  //Handle conditional modification of the list of options presented to the user
  if (additionalReqsObj?.conditions?.length > 0) {
    //Functions containing the logic for whether or not a condition applies
    const conditionFunctions: { [key: string]: () => boolean } = {
      RootNDT_NDTType_Opto: () => {
        return specialConditions.opto();
      },

      All_NDTProcedure_HasNDTType: () => {
        return parentOQEsValues.has('NDT_TYPE');
      },
    };

    //Functions containing the logic for filtering the dropdown list values in filter cases
    //Input and output should both be an array of strings
    const filterFunctions: { [key: string]: (values?: string[]) => string[] } = {
      All_NDTProcedure_FilterByNDTType: (values: string[] | undefined) => {
        let filteredValues: string[] = [];
        let ndtType = parentOQEsValues.get('NDT_TYPE')?.trim();

        if (ndtType && additionalReqsObj && additionalReqsObj.listItemsAdditionalData) {
          values?.forEach((val) => {
            val = val.trim();

            for (let itemData of additionalReqsObj.listItemsAdditionalData) {
              if (val === itemData.name.trim()) {
                if (ndtType === itemData.ndtType.trim()) {
                  filteredValues.push(val);
                }

                break;
              }
            }
          });
        }

        return filteredValues;
      },
    };

    additionalReqsObj.conditions.forEach((condition: Condition) => {
      try {
        if (!condition.condition) throw 'no condition function specified';
        if (!condition.type) throw 'no condition type specified';

        //This is the function that checks whether the condition is applicable to the OQE
        let conditionFunction = conditionFunctions[condition.condition];
        if (!conditionFunction) throw 'no condition logic found';

        if (conditionFunction()) {
          let conditionType = condition.type.toUpperCase();

          if (conditionType === CONDITION_TYPE_REPLACE) {
            if (condition.values) {
              optionsList = condition.values || [];
            } else {
              throw 'no values found for replace';
            }
          } else if (conditionType === CONDITION_TYPE_APPEND) {
            if (condition.values) {
              let origValues = fieldObj.dropdownList.trim();
              let appendValues = condition.values.join(LIST_ITEM_DELIMITER).trim();
              let addComma = origValues.length > 0 && appendValues.length > 0;

              optionsList = (origValues + (addComma ? ',' : '') + appendValues).split(',');
            } else {
              throw 'no values found for append';
            }
          } else if (conditionType === CONDITION_TYPE_FILTER) {
            if (!condition.filter) throw 'no filter function specified';

            //This is the function that does the filtering of the default values list
            let filterFunction = filterFunctions[condition.filter];
            if (!filterFunction) throw 'no filter logic found';

            //Turns CSV string of dropdown list values into an array, passes it to the filter
            //function, and converts returned array of filtered values back into a CSV string
            let inputValuesArray = optionsList;
            let filteredValuesArray = filterFunction(inputValuesArray);
            let filteredValues = filteredValuesArray.join(LIST_ITEM_DELIMITER);

            //Note: We use different logic here to check if filteredValues
            //exists because we don't want it to fail for an empty string
            if (typeof filteredValues === 'string') {
              optionsList = filteredValues.split(',');
            } else {
              throw 'invalid result from filter';
            }
          } else {
            throw 'unrecognized condition type';
          }
        }
      } catch (ex) {
        console.error(' list value conditional update failed: ' + ex);
      }
    });
  }
  return optionsList || [];
}


export const getOQEPendingPreviousValues = (find_OQE_ID: string, pendingSign:SignatureWithOQESAndFiller[]):string|undefined => {
  const matchingOQEValue = pendingSign?.[0]?.oqesCollection?.filter(oqe => oqe.name === find_OQE_ID)?.[0]?.value?.trim();
 
  console.log("FIND OQE ID: " + find_OQE_ID + " Value=" + matchingOQEValue);

  return matchingOQEValue;
};

export const isToHideForNQCEorNQCI = (signatures: SignatureWithOQESAndFiller[], routingType: string, oqe: RoutingTypeOqe) => {

        const firstPlyLayerSign = signatures.find((sig) => sig.signature.routingType === "PLY LAYER" && isGoodSign(sig.signature) && sig.signature.subRoute === 1)

        const typeOqeValue = firstPlyLayerSign?.oqesCollection?.find((oqe) => oqe.name === "POLY_TYPE")?.value

        if (routingType === "NQCI") {
          if (typeOqeValue === "HDPE" || typeOqeValue === "V") {
            if(oqe.oqe === "RIGID_BOARD_INSTALLED" || oqe.oqe === "PANEL_SURVEILLANCE_PERFORMED"){
              return true
            }
          }
          else if (typeOqeValue === "BEAD") {
            if(oqe.oqe === "BACKING_BAR_INSTALLED" || oqe.oqe === "LAST_LAYER_CHAMFERED"){
              return true
            }
          }
        }
        else if (routingType === "NQCE") {
          if (typeOqeValue === "HDPE" || typeOqeValue === "V") {
            if(oqe.oqe === "VERIFIED_BEAD_TOTAL_THK"){
              return true
            }
          }
          else if (typeOqeValue === "BEAD") {
            if(oqe.oqe === "VERIFIED_HDPE_TOTAL_THK" || oqe.oqe === "VERIFIED_PPC_TOTAL_THK"){
              return true
            }
          }
        }

        return false
}

function createHiddenOQE(xref: string, xrefSequence: string, currentRouting: string, name: string,
                         value: string, oqeCollections: { [key: string]: SignaturesOQES }, hiddenOQEIndex: number) {

   const oqeRecord = {
       id: {
         signatureId: 0,
         counter1: hiddenOQEIndex,
         xrefSeq: xrefSequence,
         xrefId: xref,
       },
       collectionName: currentRouting,
       displayName: HIDDEN_OQE,
       name: name + "_H",
       value: convertStringToNumber(value)?.toString() ?? "",
       oqeType: HIDDEN_OQE
     };

   oqeCollections[hiddenOQEIndex] = oqeRecord;
}
