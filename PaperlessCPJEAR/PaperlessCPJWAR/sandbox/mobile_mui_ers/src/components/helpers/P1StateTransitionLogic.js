import { getFinalDispKickedRtViewer } from './cpjUtils';
import { checkForRTPerformed } from '../helpers/rtChecker';
import axios from "axios";
import { MOBILE_ERS_BASE, CREDS_LOCAL, POLY, P1_RT_VIEWER } from "../../Constants"


const checkSigsForRepairWelding = (signatures) => {
    let repairWeldFound = false
  
    let sig
    for(sig of signatures){
      const oqes = sig.oqesCollection
        let oqe
        for(oqe of oqes){
          if(oqe.name && (oqe.name === "REPAIR_WELDING_REQ" || oqe.name === "REPAIR_WELDING_REQ_DISP_B")){
            if(oqe.value && oqe.value === "YES"){
              repairWeldFound = true
            }
          }
        }
    }
    return repairWeldFound
  }
  
  const rtKickRepairWelding = (cpjSignatures, allSeqSignatures, xrefSequence) =>{
  
      let rtKickRepairWeldFound = false
  
      const rtKickCurrentSeq = cpjSignatures.filter(
        s =>
          s.signature.routingType === "RT KICK REWORK" && (s.signature.signType === "S" || s.signature.signType === "P") &&
          s.signature.kicked !== "K"
      );
  
      if(checkSigsForRepairWelding(rtKickCurrentSeq)){
        rtKickRepairWeldFound = true
      }
  
      // if we checked on the current sequence and did not find an rt kick repair then we need to check the past seq as well
      if(!rtKickRepairWeldFound){
        const xrefSeqInt = parseInt(xrefSequence);
          
        const pastSequenceInt = xrefSeqInt - 1;
        
        let pastSeq = "";
        
        // if single digits, append a "0" to the front 
        if(pastSequenceInt<10) {
          pastSeq = "0" + pastSequenceInt.toString()
        }
        else {
          pastSeq = pastSequenceInt.toString()
        }
  
        const rtKickPastSeq = allSeqSignatures.filter(
          s =>
            s.signature.xrefSeq === pastSeq && s.signature.routingType === "RT KICK REWORK" && (s.signature.signType === "S" || s.signature.signType === "P") &&
            s.signature.kicked !== "K"
        );
  
        if(checkSigsForRepairWelding(rtKickPastSeq)){
          rtKickRepairWeldFound = true
        }
      }
  
      return rtKickRepairWeldFound
  }
  
  const gtaUsedOnAllLayers = (cpjSignatures) => {
  
    let gtaUsedOnAll = true
  
    const goodWeldIFSignatures = cpjSignatures.filter(
      s =>
        s.signature.routingType === "WELD INT OR FINAL" && (s.signature.signType === "S" || s.signature.signType === "P") &&
        s.signature.kicked !== "K"
    );
  
    let sig
  
    for(sig of goodWeldIFSignatures){
      let nonGtaFound = false
      const oqes = sig.oqesCollection
        let oqe
        for(oqe of oqes){
          if(oqe.name && oqe.name === "WELD_PROCESS"){
            // if we find a non gta value on a weld process for a weld int of final sign, set the flag to true
            if(oqe.value && !oqe.value.toUpperCase().includes("GTA")){ // set it to UpperCase because .includes is case sensitive
              nonGtaFound = true
              break
            }
          }
        }
        if(nonGtaFound){
          gtaUsedOnAll = false
          break
        }
    }

    return gtaUsedOnAll
  }

  const setTransitionBasedOnFinalDisp = (cpjSignatures) => {

    //new req as of 3/16/23 check on RT VIEWER final disp, if B, skip to RT VIEWER, if not go to RT SHOOTER

    const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures)

    if(finalDispValue && finalDispValue === "B"){
      return "RT_VIEWER"
    }
    else{
      return "RT_SHOOTER"
    }
  }
  
//   //CGOLDM-2204 - This needs to always be in sync with standard sign transtion logic fucntion "determineFinalVTTransitionAURandCC"
// export const determineFinalVTTransitionOLD = (cpjSignatures, allSeqSignatures, specialConditions, setTransitionForFinalLayerVT, setDisablePtCondition, parentOQEsValues, xrefSequence) => {
//   let determine60Degree = false
//   //let determineRepairWelding = false
//   let determineGtaUsed = false

//   if(specialConditions.getRTType() === "NOTRT"){
//     setTransitionForFinalLayerVT("FINAL_PT_MT")
//   }
//   else{
//     determineGtaUsed = true
//   }

//   if(determineGtaUsed){
//     //DETERMINE: Is GTA Used for all layers? (Check to see if the ‘Procedure’ on the Technique Sheets selected for ALL welding 
//     //done prior to this point contains ‘GTA’. If Yes for all layers, then Yes to this question.) 
//     //console.log("DETERMINING IF GTA USED ON ALL LAYERS")
//     if (gtaUsedOnAllLayers(cpjSignatures)) {
//       console.log("GTA USED ALL LAYERS YES")
//       //if Y: is note 4016 invoked?
//       if (specialConditions.note4016()) {
//         // console.log("NOTE 4016 YES")
//         //if Y: is this opto joint?
//         if (specialConditions.opto()) {
//           //if Y: Determine 60 degree RT ID
//           //console.log("OPTO YES")
//           determine60Degree = true
//         }
//         else {
//           //console.log("OPTO NO")
//           // Nothing else is required, a Sign will close/sat this record completly
//           setTransitionForFinalLayerVT("RECORDS_REVIEW")
//         }
//       }
//       else { //if N: Determine 60 degree RT ID
//         // console.log("NOTE 4016 NO")
//         determine60Degree = true
//       }
//     }
//     else { //if N: Determine 60 degree RT ID
//       console.log("GTA USED ALL LAYERS NO")
//       determine60Degree = true
//     }
//   }

//   if (determine60Degree) {
//     console.log("DETERMINING IF 60 DEGREE/NOTE 4042")
//     // if it is 60 degree rt
//     if (specialConditions.getRTType() === "RT4042") { //if(specialConditions.note4042()){ changed 12/21/22 to check on RT Type to be more specific than just note 4042. This checks on Rt, Rt Deg, and Jsi remarks
//       console.log("60 DEGREE/NOTE 4042 YES")
//       setDisablePtCondition(false)

//       const ptValue = parentOQEsValues.get("ACCESSIBLE_FOR_PT")
//       if (ptValue === "YES") {
//         //console.log("PT VALUE IS YES")

//         setTransitionForFinalLayerVT("FINAL_PT_MT")
//       }
//       else if (ptValue === "NO") {
//         setTransitionBasedOnFinalDisp(cpjSignatures, setTransitionForFinalLayerVT)
//       }

//     }
//     else {
//       setTransitionBasedOnFinalDisp(cpjSignatures, setTransitionForFinalLayerVT)
//     }
//   }

//   //REPAIR WELDING SECTION REMOVED PER UPDATED REQUIREMENTS 5/8/23, see UAT-2319 in jira for reference
//   // if (determineRepairWelding) {
//   //   // console.log("DETERMINING IF REPAIR WELDING WAS PERFORMED")
//   //   if (rtKickRepairWelding(cpjSignatures, allSeqSignatures, xrefSequence)) {
//   //     //console.log("REPAIR WELDING PERFORMED YES")
//   //     // IF WE DETERMINE THAT THE YES/NO RT QUESTION IS GOING TO DETERMINE OUR TRANSITIONING, SET TRANSITION TO "CHECK_RT_REPAIR_OQES" AND WE WILL CHECK LATER IN EXECUTESIGN

//   //     setDisableRtRepairCondition(false)
//   //     setTransitionForFinalLayerVT("CHECK_RT_REPAIR_OQES")
//   //   }
//   //   else {
//   //     //console.log("REPAIR WELDING PERFORMED NO")

//   //     //new req as of 3/16/23 check on RT VIEWER final disp, if B, skip to RT VIEWER, if not go to RT SHOOTER

//   //     const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures)

//   //     if(finalDispValue && finalDispValue === "B"){
//   //       setTransitionForFinalLayerVT("RT_VIEWER")
//   //     }
//   //     else{
//   //       setTransitionForFinalLayerVT("RT_SHOOTER")
//   //     }
//   //   }
//   // }

// }

export const enablePtOqe = (cpjSignatures, specialConditions) =>{

  let determine60Degree = false
  //let determineRepairWelding = false
  let determineGtaUsed = false

  if(specialConditions.getRTType() === "NOTRT"){
    return false
  }
  else{
    determineGtaUsed = true
  }

  if(determineGtaUsed){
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
          determine60Degree = true
        }
        else {
          //console.log("OPTO NO")
          // Nothing else is required, a Sign will close/sat this record completly
          return false
        }
      }
      else { //if N: Determine 60 degree RT ID
        //console.log("NOTE 4016 NO")
        determine60Degree = true
      }
    }
    else { //if N: Determine 60 degree RT ID
      //console.log("GTA USED ALL LAYERS NO")
      determine60Degree = true
    }
  }


  if (determine60Degree) {
    //console.log("DETERMINING IF 60 DEGREE/NOTE 4042")
    // if it is 60 degree rt
    if (specialConditions.getRTType() === "RT4042") { //if(specialConditions.note4042()){ changed 12/21/22 to check on RT Type to be more specific than just note 4042. This checks on Rt, Rt Deg, and Jsi remarks
      //console.log("60 DEGREE/NOTE 4042 YES")
      return true
    }
    else{
      return false
    }
  }

  return false
}


//CGOLDM-2204 - Function added for specific use in AUR and CC for P1 Final Layer VT transition logic.  This needs to always be in sync with standard sign transtion logic fucntion "determineFinalVTTransition"
export const determineFinalVTTransition = (cpjSignatures, allSeqSignatures, specialConditions, xrefSequence, oqes) => {
  let determine60Degree = false
  //let determineRepairWelding = false
  let determineGtaUsed = false

  let specialCondition;

  if(specialConditions.getRTType() === "NOTRT"){
    specialCondition = "FINAL_PT_MT";
  }
  else{
    determineGtaUsed = true
  }

  if(determineGtaUsed){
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
          determine60Degree = true
        }
        else {
          //console.log("OPTO NO")
          // Nothing else is required, a Sign will close/sat this record completly
          specialCondition = "RECORDS_REVIEW";
        }
      }
      else { //if N: Determine 60 degree RT ID
        //console.log("NOTE 4016 NO")
        determine60Degree = true
      }
    }
    else { //if N: Determine 60 degree RT ID
      //console.log("GTA USED ALL LAYERS NO")
      determine60Degree = true
    }
  }


  if (determine60Degree) {
    //console.log("DETERMINING IF 60 DEGREE/NOTE 4042")
    // if it is 60 degree rt
    if (specialConditions.getRTType() === "RT4042") { //if(specialConditions.note4042()){ changed 12/21/22 to check on RT Type to be more specific than just note 4042. This checks on Rt, Rt Deg, and Jsi remarks
      //console.log("60 DEGREE/NOTE 4042 YES")

      if (oqes) { // in the case of Cut Chit and AUR the oqes will be passed in
        const ptOqe = oqes.find(oqe => oqe.name === "ACCESSIBLE_FOR_PT")

        if (ptOqe && ptOqe.value === "YES") {
          specialCondition = "FINAL_PT_MT";

        }
        else if (ptOqe && ptOqe.value === "NO") {
          //new req as of 3/16/23 check on RT VIEWER final disp, if B, skip to RT VIEWER, if not go to RT SHOOTER

          specialCondition = setTransitionBasedOnFinalDisp(cpjSignatures)

          // const finalDispValue = getFinalDispKickedRtViewer(cpjSignatures)

          // if(finalDispValue && finalDispValue === "B"){
          //   specialCondition = "RT_VIEWER"
          // }
          // else{
          //   specialCondition = "RT_SHOOTER"
          // }
        }
      }

    }
    else {
       //new req as of 3/16/23 check on RT VIEWER final disp, if B, skip to RT VIEWER, if not go to RT SHOOTER

       specialCondition = setTransitionBasedOnFinalDisp(cpjSignatures)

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

}   

// gta used on all steps
const gtaUsedOnAllSteps = (cpjSignatures) => {
  
  let gtaUsedOnAll = true

  const goodWeldProcessSignatures = cpjSignatures.filter(
    s =>
      (s.signature.routingType === "WELD INT OR FINAL" || s.signature.routingType === "TACK" || s.signature.routingType === "WELD ROOT") && (s.signature.signType === "S" || s.signature.signType === "P") &&
      s.signature.kicked !== "K"
  );

  let sig

  for(sig of goodWeldProcessSignatures){
    let nonGtaFound = false
    const oqes = sig.oqesCollection
      let oqe
      for(oqe of oqes){
        if(oqe.name && oqe.name === "WELD_PROCESS"){
          // if we find a non gta value on a weld process oqe, set the flag to true
          if(oqe.value && !oqe.value.toUpperCase().includes("GTA")){ // set it to UpperCase because .includes is case sensitive
            nonGtaFound = true
            break
          }
        }
      }
      if(nonGtaFound){
        gtaUsedOnAll = false
        break
      }
  }

  //console.log("GTA used on all steps " + gtaUsedOnAll)
  return gtaUsedOnAll
}

// check for heat treated off of final layer vt oqe = N
// check for cryogenic material off of final layer vt oqe = N
const heatTreatedOrCryogenicMat = (cpjSignatures) => {
  let heatTreatedOrCryogenic = false;
 
  const goodFinalVTSignatures = cpjSignatures.filter(
    s =>
      s.signature.routingType === "FINAL LAYER VT" && (s.signature.signType === "S" || s.signature.signType === "P") &&
      s.signature.kicked !== "K"
  );

  let sig

  for(sig of goodFinalVTSignatures){
    const oqes = sig.oqesCollection
      let oqe
      for(oqe of oqes){
        if(oqe.name && oqe.name === "HEAT_TREATED" || oqe.name && oqe.name === "CRYOGENIC_MATERIAL"){
          // if we find a heat treated or cryogenic value that is Y, set it to true
          //console.log("oqe value is " + oqe.value)
          if(oqe.value && oqe.value.toUpperCase() === "YES"){
            heatTreatedOrCryogenic = true
            //console.log("HEAT_TREATED or CRYOGENIC_MATERIAL true")
            break
          }
        }
      }
  }

  return heatTreatedOrCryogenic
}

// check that welder is EB (Badge # does not begin with an ‘8’)
const isEbWelder = (userInfo) => {
  const badge = userInfo.badge

  if(!badge.startsWith("8")){
    //console.log("IS EB Welder")
    return true
  }
  else{
    //console.log("IS not EB Welder")
    return false
  }
}

// weld performed at EB (Lead Trade begins with 1-9)
const isEbWeld = (infoCPJDetails) => {
  const leadTrade = infoCPJDetails.leadTrade

  if(leadTrade.startsWith("1") || leadTrade.startsWith("2") || leadTrade.startsWith("3") || leadTrade.startsWith("4") || leadTrade.startsWith("5") || leadTrade.startsWith("6") || leadTrade.startsWith("7") || leadTrade.startsWith("8") || leadTrade.startsWith("9")){
    //console.log("IS EB Weld")
    return true
  }
  else{
    //console.log("IS not EB Weld")
    return false
  }
}


export const determineRtViewerTransition = (cpjSignatures, userInfo, specialConditions, infoCPJDetails) => {
  let condition = "FINAL PT MT"
  
  // CONDITIONS FOR QAR transition
  
  // GTA is used on all steps (weld i/f, tack, and weld root)

  // check for heat treated off of final layer vt oqe = N

  // check for cryogenic material off of final layer vt oqe = N

  // check that welder is EB (Badge # does not begin with an ‘8’)

  // weld performed at EB (Lead Trade begins with 1-9)

  // not opto joint

  // ELSE transition to FINAL PT/MT INSP
 //console.log("OPTO?? " + specialConditions.opto())
  if(gtaUsedOnAllSteps(cpjSignatures) && !heatTreatedOrCryogenicMat(cpjSignatures) && isEbWelder(userInfo) && isEbWeld(infoCPJDetails) && !specialConditions.opto()){
    condition = "RECORDS REVIEW"
  }

  return condition
}
  
export const determineRtKickCorrectedTransition = (cpjSignatures, oqeCollections, errorMessages) =>{
  const finalDispOqeValue = getFinalDispKickedRtViewer(cpjSignatures)
 
  let stateTransitionValue = ""

  if(finalDispOqeValue === "B"){
    const baseMatIndicationNFOqe = oqeCollections.find(oqe => oqe.name === "BASE_MAT_INDICATION_NOT_FOUND")
    const allowableIndicationSatOqe = oqeCollections.find(oqe => oqe.name === "ALLOWABLE_INDICATION_SAT")
    const dispBRepairWeldingRequiredOqe = oqeCollections.find(oqe => oqe.name === "REPAIR_WELDING_REQ_DISP_B")

    if(baseMatIndicationNFOqe && baseMatIndicationNFOqe.value === "NO"){
      stateTransitionValue = "RT_SHOOTER"
    }
    else if(baseMatIndicationNFOqe && baseMatIndicationNFOqe.value === "YES" && allowableIndicationSatOqe && allowableIndicationSatOqe.value === "YES"){
      stateTransitionValue = "RT_VIEWER"
    }
    else if(allowableIndicationSatOqe && allowableIndicationSatOqe.value === "NO" && dispBRepairWeldingRequiredOqe && dispBRepairWeldingRequiredOqe.value === "YES"){
      stateTransitionValue = "RT_KICK_5XVT"
    }
    else if(allowableIndicationSatOqe && allowableIndicationSatOqe.value === "NO" && dispBRepairWeldingRequiredOqe && dispBRepairWeldingRequiredOqe.value === "NO"){
      stateTransitionValue = "FINAL_LAYER_VT"
    }
  }
  else if(finalDispOqeValue === "R" || finalDispOqeValue === "V"){
    const blendRequiredOqe = oqeCollections.find(oqe => oqe.name === "BLEND_REQUIRED")
    const blendCompleteOqe = oqeCollections.find(oqe => oqe.name === "BLEND_COMPLETE")
    const removeIndicationsOqe = oqeCollections.find(oqe => oqe.name === "REMOVE_INDICATIONS")
    const additionalWeldingOqe = oqeCollections.find(oqe => oqe.name === "ADDT_WELDING_REQ")
    const repairWeldingRequiredOqe = oqeCollections.find(oqe => oqe.name === "REPAIR_WELDING_REQ")

    if(blendRequiredOqe && blendRequiredOqe.value === "YES" && blendCompleteOqe && blendCompleteOqe.value === "YES"){
      stateTransitionValue = "FINAL_LAYER_VT"
    }
    // In this case if blend complete is NO, then we cannot allow a signoff, returning the string ERROR_BLEND_COMPLETE_NO so that in SignatureContentP1 we can add an error message
    else if(blendRequiredOqe && blendRequiredOqe.value === "YES" && blendCompleteOqe && blendCompleteOqe.value === "NO"){
      errorMessages.current.push("If blend is required, you cannot sign off until blend is complete.")
    }
    else if(blendRequiredOqe && blendRequiredOqe.value === "NO"){
      if(removeIndicationsOqe && removeIndicationsOqe.value === "YES"){
        if(repairWeldingRequiredOqe && repairWeldingRequiredOqe.value === "YES"){
          stateTransitionValue = "RT_KICK_5XVT"
        }
        else if(repairWeldingRequiredOqe && repairWeldingRequiredOqe.value === "NO"){
          stateTransitionValue = "FINAL_LAYER_VT"
        }
      }
      else if(removeIndicationsOqe && removeIndicationsOqe.value === "NO"){
        if(additionalWeldingOqe && additionalWeldingOqe.value === "YES"){
          stateTransitionValue = "WELD_IF"
        }
        // In this scenario, we stay on this routing because the user has to sign and then must perform a CUT CHIT
        else if(additionalWeldingOqe && additionalWeldingOqe.value === "NO"){
          stateTransitionValue = "RT_KICK_REWORK"
        }
      }
    }
  }

  return stateTransitionValue
}

const oneSignatureRecord = (record, processType) => {

  return {
    signature: {
      xrefId: record.xrefId,
      xrefSeq: record.xrefSeq,
      signType: "S",
      username: record.username,
      badge: record.badge,
      routingType: record.routingTypeRaw,
      subRoute: record.subRoute,
      comments: record.comments,
      dateTime: record.rawDate,
      changeNumber: record.changeNumber,
      id: null
    },
    oqesCollection: record.oqesCollection,
    processType: processType
  };

}

export const getNextRoutingFromPrev = (adminAction, allSeqSignatures, processType, xrefSequence, prevRecords, setLastPrevRouting, bayDesignReqs, userInfo, info, specialConditions, stopLightStatus, leadTrade, jointType) => {
  //allRecords is the list of all of the prevs, this will be passed into the service and used for figuring out transitions on P2, Poly, and Lead
  const allRecords = []
  let specialCondition
  let lastPrev
  let currentSeqSigs


  if (adminAction === "REWORK") {
    //currentSeqSigs will be a combination of the existing signatures for the current sequence + the prev'd signatures, this will be used on P1 transition logic
    currentSeqSigs = allSeqSignatures.filter(
      s =>
        s.signature.xrefSeq === xrefSequence
    );

    lastPrev = prevRecords[prevRecords.length - 1]
    prevRecords.map((prevRecord, index) => {
      allRecords.push(oneSignatureRecord(prevRecord, processType));
      currentSeqSigs.push(oneSignatureRecord(prevRecord, processType));
    });

  } else if (adminAction === "CUT_CHIT") {
    // for cut chit, we will be preving everything from the start up until the routing we want to stop at, we only need
    // to grab the kicked RT VIEWER signs for a special case when the lastPrev is FINAL LAYER VT and we need to check final disp
    currentSeqSigs = allSeqSignatures.filter(s => s.signature.xrefSeq === xrefSequence && s.signature.routingType === P1_RT_VIEWER && s.signature.signType === "K");

    lastPrev = prevRecords[prevRecords.length - 1][0].record
    prevRecords.map((prevRecord, index) => {
      allRecords.push(oneSignatureRecord(prevRecord[0].record, processType));
      currentSeqSigs.push(oneSignatureRecord(prevRecord, processType));
    });
  }

  setLastPrevRouting(lastPrev.routingTypeRaw)

  let exclusionInspection = false;

  if (processType === "LEADP1") {
    const exclusionValue = bayDesignReqs.leadInstallReq.exclusionInspPanelSide
    if (exclusionValue) {
      exclusionInspection = true
    }
  }

  if (lastPrev.routingTypeRaw === "RECORDS REVIEW" && processType === "P1") {
    if (checkForRTPerformed(currentSeqSigs)) {
      specialCondition = "RT_YES"
    }
    else {
      specialCondition = "RT_NO"
    }
  }
  else if (lastPrev.routingTypeRaw === "RT VIEWER" && processType === "P1") {
    specialCondition = determineRtViewerTransition(currentSeqSigs, userInfo, specialConditions, info)
  }
  else if (lastPrev.routingTypeRaw === "RT KICK REWORK" && processType === "P1") {

    const oqes = lastPrev.oqesCollection;
    specialCondition = determineRtKickCorrectedTransition(allSeqSignatures, oqes)
  }
  else if (lastPrev.routingTypeRaw === "FINAL LAYER VT" && processType === "P1") {

    const oqes = lastPrev.oqesCollection;

    // export const determineFinalVTTransition = (cpjSignatures, allSeqSignatures, specialConditions, setTransitionForFinalLayerVT, setDisablePtCondition, setDisableRtRepairCondition, parentOQEsValues, xrefSequence, oqes) => {

    specialCondition = determineFinalVTTransition(currentSeqSigs, allSeqSignatures, specialConditions, xrefSequence, oqes)
  }

  const payload = {
    listOfSignatures: allRecords,
    stopLightStatus: stopLightStatus,
    exclusionInspection: exclusionInspection,
    action: adminAction, //"CUT_CHIT" or REWORK
    leadTrade: leadTrade,
    jointType: jointType,
    specialCondition: specialCondition
  }

  return axios.post(`${MOBILE_ERS_BASE}/getNextStateWithConditionCheck`, payload, CREDS_LOCAL)
};