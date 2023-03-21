import Grid from "@material-ui/core/Grid";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import { P2_BUDDYCHECK, P2_PRETACK, P2_POSTTACK, P2_ROOT_UNSAT_CORRECTED, P2_UNSAT_CORRECTED, P2_WELDINT_OR_FINAL, LEADP1, SHEET_FAB_RTI_F1, SHEET_FAB_VT_INSP_F1, QA_NQC_REVIEW_F1,
   LEADF1, PIP_SCRIBE_LINE_INSP_P1, ROASSIGN_P1, PIP_TRADE_RTI_P1, PIP_VT_INSP_P1, PIP_UT_IV_INSP_P1, LEADL3, SHT_LAND_RTI_L3, SHT_LAND_VT_INSP_L3, QA_NQC_REVIEW_L3, LEADC4, CAULK_JS_NQI_FA_C4, ROASSIGN_C4, CAULK_JS_RTI_C4, CAULK_JS_VT_INSP_C4, QA_NQC_REVIEW_C4, LEADF4,
    CAULK_JS_VT_INSP_F4, QA_NQC_REVIEW_F4, LEADL6, FINAL_DMG_RTI_L6, FINAL_DMG_VT_INSP_L6, QA_NQC_REVIEW_L6, P2, LEADB4, ROASSIGN_B4, BURN_JS_TFA_B4, BURN_JS_RTI_B4, BURN_JS_VT_UT_INSP_B4, QA_NQC_REVIEW_B4,
    P1, P1_REFIT, P1_FIT, P1_CONSUMABLE_INSERT, P1_PRETACK, P1_GRADE_A, P1_TACK, P1_POSTTACK, P1_BUDDYCHECK, P1_WELDROOT, P1_ROOT_NDT, P1_ROOT_KICK_CORRECTED, P1_WELDINT_OR_FINAL, P1_INT_LAYER_INSPECTION, P1_INT_KICK_CORRECTED, P1_FINAL_LAYER_VT, P1_FVT_KICK_CORRECTED, P1_RT_SHOOTER, P1_RT_VIEWER, P1_RT_KICK_CORRECTED, P1_RT_KICK_5XVT, P1_FINAL_PT_MT_INSP, P1_PT_MT_KICK_CORRECTED, P1_RECORDS_REVIEW, P1_FILE_RT_FILM_PACKS
  } from "../../Constants";

// Here is a revised list of the CPJ Status and Next Job values to be used by Paperless CPJ app.  
//The 9 characters on the right column is what is written to ERS in the CPJ Status and Next Job.  Paperless CPJ will always use the full string on the left column.  
//CPJ Status allows for 10 characters.  Next Job is limited to 9 characters.
// BUDDY CHECK               --->  BUDDY CHK
// FINAL NDT                 --->  FINAL NDT 
// FIT                       --->  FIT
// GRADE A                   --->  GRADE A
// POST TACK INSP            --->  POST TK I
// PRE-TACK INSP             --->  PRE TK I
// REFIT                     --->  REFIT
// ROOT NDT                  --->  ROOT NDT
// ROOT UNSAT CORRECTED      --->  ROOT FIX
// TACK                      --->  TACK
// UNSAT CORRECTED           --->  FINAL FIX
// WELD INT OR FINAL         --->  WELD I/F
// WELD ROOT                 --->  WELD ROOT


// We also had the following which must also be removed:
// ROOT 5X VT
// REMOVE INDICATIONS
//
// Fuction will take in the existing routing from CPJ Routings DB table and convert it to the agreed more readable 9 char names to send over to ERS
// Both CPJ Status and NextJob will then be set to this mapped value.  For any routings that are already 9 chars or less there is no conversion needed.
// Note: some special items listed as follow will also not need conversion, they are also all 9 chars or less.  NOT ISSUED, JFP2, SOLD, COMPLM
export const convertRouting2ERS = (cpjRoutingLongName) => {

  let nineCharacterRoutingName = cpjRoutingLongName;

  switch (cpjRoutingLongName) {
    case P2_BUDDYCHECK:
      // console.log("BUDDY CHECK found")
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
    case P2_WELDINT_OR_FINAL:
      nineCharacterRoutingName = `WELD I/F`;
      break;
    default:
      // console.log("Default, no matches so return value passed in.")
      break;
  }

  return nineCharacterRoutingName;
}

export const convertRoutingNameToDesktop = (routingName, processType) => {
  let nineCharacterRoutingName = routingName;

  switch (processType) {
    case P2:
      switch (routingName) {
        case P2_BUDDYCHECK:
          // console.log("BUDDY CHECK found")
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
        case P2_WELDINT_OR_FINAL:
          nineCharacterRoutingName = `WELD I/F`;
          break;
        default:
          // console.log("Default, no matches so return value passed in.")
          break;
      }
      break
    case LEADF1:
      switch (routingName) {
        case SHEET_FAB_RTI_F1:
          nineCharacterRoutingName = `FABTRADE`
          break
        case SHEET_FAB_VT_INSP_F1:
          nineCharacterRoutingName = `FABINSP`
          break
        case QA_NQC_REVIEW_F1:
          nineCharacterRoutingName = `REVJT`
          break
      }
      break
    case LEADP1:
      switch (routingName) {
        case PIP_SCRIBE_LINE_INSP_P1:
          nineCharacterRoutingName = `PIPINSPSL`
          break
        case ROASSIGN_P1:
          nineCharacterRoutingName = `OPERASGN`
          break
        case PIP_TRADE_RTI_P1:
          nineCharacterRoutingName = `PIPTRADE`
          break
        case PIP_VT_INSP_P1:
          nineCharacterRoutingName = `PIPINSP1`
          break
        case PIP_UT_IV_INSP_P1:
          nineCharacterRoutingName = `PIPINSP2`
          break
      }
      break
    case LEADL3:
      switch (routingName) {
        case SHT_LAND_RTI_L3:
          nineCharacterRoutingName = `INSTLTRD`
          break
        case SHT_LAND_VT_INSP_L3:
          nineCharacterRoutingName = `INSTLINSP`
          break
        case QA_NQC_REVIEW_L3:
          nineCharacterRoutingName = `REVJT`
          break
      }
      break
    case LEADC4:
      switch (routingName) {
        case CAULK_JS_NQI_FA_C4:
          nineCharacterRoutingName = `CAULKINSP`
          break
        case ROASSIGN_C4:
          nineCharacterRoutingName = `OPERASGN`
          break
        case CAULK_JS_RTI_C4:
          nineCharacterRoutingName = `CAULKRDY`
          break
        case CAULK_JS_VT_INSP_C4:
          nineCharacterRoutingName = `CAULKINSP`
          break
        case QA_NQC_REVIEW_C4:
          nineCharacterRoutingName = `REVJT`
          break
      }
      break
    case LEADF4:
      switch (routingName) {
        case CAULK_JS_VT_INSP_F4:
          nineCharacterRoutingName = `CAULKINSP`
          break
        case QA_NQC_REVIEW_F4:
          nineCharacterRoutingName = `REVJT`
          break
      }
      break
    case LEADB4:
      switch (routingName) {
        case ROASSIGN_B4:
          nineCharacterRoutingName = `OPERASGN`
          break
        case BURN_JS_TFA_B4:
          nineCharacterRoutingName = `BURNTRD`
          break
        case BURN_JS_RTI_B4:
          nineCharacterRoutingName = `BURNRDY`
          break
        case BURN_JS_VT_UT_INSP_B4:
          nineCharacterRoutingName = `BURNINSP`
          break
        case QA_NQC_REVIEW_B4:
          nineCharacterRoutingName = `REVJT`
          break
      }
      break
    case LEADL6:
      switch (routingName) {
        case FINAL_DMG_RTI_L6:
          nineCharacterRoutingName = `DMGTRADE`
          break
        case FINAL_DMG_VT_INSP_L6:
          nineCharacterRoutingName = `DMGINSP`
          break
        case QA_NQC_REVIEW_L6:
          nineCharacterRoutingName = `REVJT`
          break
      }
      break
    case P1:
      switch (routingName) {
        case P1_CONSUMABLE_INSERT:
          nineCharacterRoutingName = `CONS INS`
          break
        case P1_PRETACK:
          nineCharacterRoutingName = `PRE TK I`
          break
        case P1_POSTTACK:
          nineCharacterRoutingName = `POST TK I`
          break
        case P1_BUDDYCHECK:
          nineCharacterRoutingName = `BUDDY CHK`
          break
        case P1_ROOT_KICK_CORRECTED:
          nineCharacterRoutingName = `ROOT FIX`
          break
        case P1_WELDINT_OR_FINAL:
          nineCharacterRoutingName = `WELD I/F`
          break
        case P1_INT_LAYER_INSPECTION:
          nineCharacterRoutingName = `I/F INSP`
          break
        case P1_INT_KICK_CORRECTED:
          nineCharacterRoutingName = `I/F INSPK`
          break
        case P1_FINAL_LAYER_VT:
          nineCharacterRoutingName = `FINAL VT`
          break
        case P1_FVT_KICK_CORRECTED:
          nineCharacterRoutingName = `FINAL FIX`
          break
        case P1_RT_SHOOTER:
          nineCharacterRoutingName = `RT SHOOT`
          break
        case P1_RT_KICK_CORRECTED:
          nineCharacterRoutingName = `RT KICK`
          break
        case P1_RT_KICK_5XVT:
          nineCharacterRoutingName = `RT 5XVT`
          break
        case P1_FINAL_PT_MT_INSP:
          nineCharacterRoutingName = `FIN INSP`
          break
        case P1_PT_MT_KICK_CORRECTED:
          nineCharacterRoutingName = `PTMT KICK`
          break
        case P1_RECORDS_REVIEW:
          nineCharacterRoutingName = `RECORDS`
          break
        case P1_FILE_RT_FILM_PACKS:
          nineCharacterRoutingName = `FILE RT`
          break
      }
    default:

  }
  return nineCharacterRoutingName;
}

//Function to help convert DB timestamp to a more user friendly UI date and time.  This applies to CPJ DB records only and not ERS timestamps.
export const convertUTCDateToLocalDate = date => {
  const localDate = new Date(
    date.getTime() + date.getTimezoneOffset() * 60 * 1000
  );

  const offset = date.getTimezoneOffset() / 60;
  const hours = date.getHours();

  localDate.setHours(hours + offset);
  const intlDateTime = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: '2-digit', day: '2-digit', year: 'numeric', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }).format(localDate)
  // console.log(intlDateTime)

  return intlDateTime;
};

export const convertToERSMainFrameFormat = (dateString, oqeType) => {
  let mainFrameTypeDate = dateString;

  if (oqeType === "NDT_DISPOSITION_DATE") {
    // console.log(dateString);
    //Convert YYYY-MM-DD format to MM/DD/YYYY

    const dd = dateString.substring(8, 10)
    const mm = dateString.substring(5, 7)
    const yy = dateString.substring(2, 4)

    mainFrameTypeDate = mm + '/' + dd + '/' + yy;

  }
  else {
    console.log(dateString);
    const dateToConvert = new Date(dateString)

    const dd = String(dateToConvert.getDate()).padStart(2, '0');
    const mm = String(dateToConvert.getMonth() + 1).padStart(2, '0'); //January is 0!
    const yy = dateToConvert.getFullYear().toString().substring(2, 4)

    mainFrameTypeDate = mm + '/' + dd + '/' + yy;
  }

  return mainFrameTypeDate;
};

export const getDistinctList = (entireList) => {

  if (!entireList) {
    return ""
  }
  else {
    return [...new Set(entireList)]
  }
}

export const getLayer = signature => {
  let layerName = "";

  if (signature.signature.routingType === P2_WELDINT_OR_FINAL) {
    const weldLayerCount = signature.oqesCollection 
      ? signature.oqesCollection .filter(oqe => oqe.name === "WELD_LAYER")
      : null;

    if (weldLayerCount !== null) {

      weldLayerCount[0]
        ? (layerName = ` - Layer ${weldLayerCount[0].value}`)
        : null;
    }
  }
  else if (signature.signature.routingType === "PLY LAYER" || signature.signature.routingType === "PLY CHECK") {
    const layerCount = signature.signature.subRoute

    layerName = ` - Layer ${layerCount}`
  }

  return layerName;
};

export const isN834InspectionRouting = (routingType) =>{

  let inspRouting = false;  //default unless one of below conditions is true

  switch (routingType) {
    case "SHEET FAB VT INSP":
      inspRouting = true;
      break;
    case "PIP IV INSP":
      inspRouting = true;
      break;
    case "PIP VT INSP":
      inspRouting = true;
      break;
    case "SHT LAND VT INSP":
      inspRouting = true;
      break;
    case "CAULK JS VT INSP":
      inspRouting = true;
      break;
    case "BURN JS IV INSP":
      inspRouting = true;
      break;
    case "BURN JS VT INSP":
      inspRouting = true;
      break;
    case "FINAL DMG VT INSP":
      inspRouting = true
      break;

    default:
      break;
  }

  return inspRouting;
}

export const isN811InspectionRouting = (routingType) =>{

  let inspRouting = false;  //default unless one of below conditions is true

  switch (routingType) {
    case "PIP UT INSP":
      inspRouting = true;
      break;
    case "BURN JS UT INSP":
      inspRouting = true;
      break;

    default:
      break;
  }
  
  return inspRouting;
}

export const getSpecialRoutingName = (routingName, signature) => {

  let specialRoutingName = routingName;

  if (routingName === P1_WELDINT_OR_FINAL ) {  //P1 and P2 have the same routing name
    specialRoutingName = specialRoutingName + getWeldLayer(signature);
  }
  else if (routingName === P1_INT_LAYER_INSPECTION || routingName === P1_INT_KICK_CORRECTED ) {
    specialRoutingName = `${getSubRouteLayer(signature, true)}  ${specialRoutingName}`
  }
  else if (routingName === "PLY LAYER" || routingName === "PLY CHECK") {
    specialRoutingName = specialRoutingName + getSubRouteLayer(signature);
  }

  return specialRoutingName;
}


export const getWeldLayer = (signature) => {
  let weldLayerName = "";

  const weldLayerCount = signature.oqesCollection && signature.oqesCollection .filter(oqe => oqe.name === "WELD_LAYER");

  weldLayerCount[0] && (weldLayerName = ` - Layer ${weldLayerCount[0].value}`);

  return weldLayerName;
};

export const getSubRouteLayer = (signature, indent) => {
  let layerName = "";

  //CGOLDM-2028 P1 Special grouping display for WELD INT OR FINAL, INT LAYER INSPECTION, and INT KICK CORRECTED
  // const dashesDisplayed = showLongDashes ? " ------ " : " - ";
  const preFixDisplay = indent ? "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0" : " - "; //Force spaces in table display to mimic children indent records.
  const layerCount = signature.signature.subRoute

  layerName = `${preFixDisplay} Layer ${layerCount}`

  return layerName;
};

// function for P1 FIT routing, hide Part 1 or Part 2 Mic and associated oqes based on material level 1 and material level 2 values
export const hideBasedOnMatLevel = (oqe, currentRouting, materialLevel1, materialLevel2) => {
  let hideMe = true

  // if material level 1 = 1, show the part 1 oqes, if material level 2 = 1, show the part 2 oqes
  if(currentRouting === "FIT" && (oqe.oqe === "PART_1_MIC" || oqe.oqe === "PART_1_RMR_NUM" || oqe.oqe === "PART_1_NOT_RECORDED_MQS")){
    if(materialLevel1 && materialLevel1 == "1"){
      hideMe = false
    }
  }
  else if(currentRouting === "FIT" && (oqe.oqe === "PART_2_MIC" || oqe.oqe === "PART_2_RMR_NUM" || oqe.oqe === "PART_2_NOT_RECORDED_MQS")){
    if(materialLevel2 && materialLevel2 == "1"){
      hideMe = false
    }
  }
  else{
      hideMe = false
  }

  return hideMe
}

export const getFinalDispKickedRtViewer = (cpjSignatures) =>{
  let finalDispOqeValue = ""

  const validRTViewerSigns = cpjSignatures.filter(s => s.signature.routingType === P1_RT_VIEWER && s.signature.signType === "K");

  const oqes = validRTViewerSigns && (validRTViewerSigns.length > 0) && validRTViewerSigns[validRTViewerSigns.length - 1].oqesCollection


  let finalDispOqe

  if(oqes){
    finalDispOqe = oqes.filter(oqe => oqe.name.includes("FINAL_DISPOSITION"));
  }

  if(finalDispOqe && finalDispOqe[0]){
    finalDispOqeValue = finalDispOqe[0].value
  }

  return finalDispOqeValue
}

export const hideBasedOnFinalDispAndOqes = (oqe, currentRouting, cpjSignatures, rtKickCorrectedOqes) => {
  let hideMe = true

  if(currentRouting === "RT KICK REWORK"){
    const finalDispOqeValue = getFinalDispKickedRtViewer(cpjSignatures)

    if(finalDispOqeValue){

      // if(finalDispOqeValue === "V"){
      //   if(oqe.oqe === "BLEND_REQUIRED" || oqe.oqe === "BLEND_COMPLETE"){
      //     hideMe = false;
      //   }
      // }
      if(finalDispOqeValue === "B"){
        if(oqe.oqe === "BASE_MAT_INDICATION_NOT_FOUND"){
          hideMe = false;
        }
        else if(oqe.oqe === "BASE_MAT_INDICATION_WZ" ||
          oqe.oqe === "ALLOWABLE_INDICATION_SAT" || oqe.oqe === "DEPTH_OF_EXCAVATION_DISP_B" || oqe.oqe === "REPAIR_WELDING_REQ_DISP_B"){
            if(rtKickCorrectedOqes.get("BASE_MAT_INDICATION_NOT_FOUND") === "YES"){
              hideMe = false
            }
          }
      }
      else if(finalDispOqeValue === "R" || finalDispOqeValue === "V"){
        if(oqe.oqe === "WELDING_ENGINEERING_REQUIRED" || oqe.oqe === "BLEND_REQUIRED" || oqe.oqe === "BLEND_COMPLETE"){
          hideMe = false;
        }
        else if(oqe.oqe === "REMOVE_INDICATIONS" || oqe.oqe === "DEPTH_OF_EXCAVATION" || oqe.oqe === "REPAIR_WELDING_REQ" || oqe.oqe === "ADDT_WELDING_REQ"){
          if(rtKickCorrectedOqes.get("BLEND_REQUIRED") === "NO"){
            hideMe = false
          }
        }
      }
    }
  }
  else{
    hideMe = false
  }

  return hideMe
}


//Old Methods 
// const getWeldLayer = signature => {
//   let weldLayerName = "";

//   const weldLayerCount = signature.oqesCollection
//     ? signature.oqesCollection.filter(oqe => oqe.name === "WELD_LAYER")
//     : null;

//   weldLayerCount[0]
//     ? (weldLayerName = ` - Layer ${weldLayerCount[0].value}`)
//     : null;

//   return weldLayerName;
// };

// const getPlyLayer = signature => {
//   let layerName = "";

//   const layerCount = signature.signature.subRoute

//   layerName = ` - Layer ${layerCount}`

//   return layerName;
// };

