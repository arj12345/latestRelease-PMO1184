import Grid from "@material-ui/core/Grid";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import { P2_BUDDYCHECK, P2_PRETACK, P2_POSTTACK, P2_ROOT_UNSAT_CORRECTED, P2_UNSAT_CORRECTED, P2_WELDINT_OR_FINAL, LEADP1, SHEET_FAB_RTI_F1, SHEET_FAB_VT_INSP_F1, QA_NQC_REVIEW_F1, LEADF1, PIP_SCRIBE_LINE_INSP_P1, ROASSIGN_P1, PIP_TRADE_RTI_P1, PIP_VT_INSP_P1, PIP_UT_IV_INSP_P1, LEADL3, SHT_LAND_RTI_L3, SHT_LAND_VT_INSP_L3, QA_NQC_REVIEW_L3, LEADC4, CAULK_JS_NQI_FA_C4, ROASSIGN_C4, CAULK_JS_RTI_C4, CAULK_JS_VT_INSP_C4, QA_NQC_REVIEW_C4, LEADF4, CAULK_JS_VT_INSP_F4, QA_NQC_REVIEW_F4, LEADL6, FINAL_DMG_RTI_L6, FINAL_DMG_VT_INSP_L6, QA_NQC_REVIEW_L6, P2, LEADB4, ROASSIGN_B4, BURN_JS_TFA_B4, BURN_JS_RTI_B4, BURN_JS_VT_UT_INSP_B4, QA_NQC_REVIEW_B4 } from "../../Constants";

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
    console.log(dateString);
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
    const weldLayerCount = signature.oqes
      ? signature.oqes.filter(oqe => oqe.id.name === "WELD_LAYER")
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


//Function to show nicely formatted Signature OQEs in a grid layout.  Proper formatting of a signature record is required.
// export const showOQEDetails = signature => {
//   const oqesList = [];
//   signature.oqes
//     ? signature.oqes.map((oqe, index) =>
//       oqesList.push(
//         <Grid key={index} item xs={3}>
//           <RoutingsOQERow
//             key={index}
//             label={oqe.id.name}
//             labelData={oqe.value}
//           />
//         </Grid>
//       )
//     )
//     : null;

//   signature.oqesCollection
//     ? signature.oqesCollection.map((oqe, index) => {
//       oqesList.push(
//         <Grid key={index} item xs={3}>
//           <RoutingsOQERow
//             key={index}
//             label={oqe.displayName}
//             labelData={oqe.value}
//           />
//         </Grid>
//       )
//     }
//     )
//     : null;

//   let keyIndexCounter = 1000;

//   signature.fillers
//     ? signature.fillers.map((oqe, index) => {
//       const fillerCounter = index + 1;
//       keyIndexCounter = keyIndexCounter + 10; //Used to generate a unique key for react mapping and avoid react unique key warning message.
//       oqesList.push(
//         <Grid key={keyIndexCounter} item xs={3}>
//           <RoutingsOQERow
//             key={keyIndexCounter + 1}
//             label={`Filler ${fillerCounter} MIC`}
//             labelData={oqe.fillerMic}
//           />
//           <RoutingsOQERow
//             key={keyIndexCounter + 2}
//             label={`Filler ${fillerCounter} Material Type`}
//             labelData={oqe.fillerMatType}
//           />
//           <RoutingsOQERow
//             key={keyIndexCounter + 3}
//             label={`Filler ${fillerCounter} Material Size`}
//             labelData={oqe.fillerMatSize}
//           />
//         </Grid>
//       );
//     })
//     : null;

//   // console.log(
//   //   `Routing Type=${signature.signature.routingType} OQE List Size=${oqesList.length}`
//   // );

//   if (oqesList.length === 0) {
//     return null;
//   }

//   return (
//     <>
//       <Grid item xs={12}>
//         <Grid container item xs={12} spacing={1}>
//           {oqesList}
//         </Grid>
//       </Grid>
//     </>
//   );



// };
