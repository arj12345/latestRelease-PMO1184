const checkSigsForRepairWelding = (signatures) => {
    let repairWeldFound = false
  
    let sig
    for(sig of signatures){
      const oqes = sig.oqesCollection
        let oqe
        for(oqe of oqes){
          if(oqe.name && oqe.name === "REPAIR_WELDING_REQ"){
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
          s.signature.routingType === "RT KICK CORRECTED" && (s.signature.signType === "S" || s.signature.signType === "P") &&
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
            s.signature.xrefSeq === pastSeq && s.signature.routingType === "RT KICK CORRECTED" && (s.signature.signType === "S" || s.signature.signType === "P") &&
            s.signature.kicked !== "K"
        );
  
        if(checkSigsForRepairWelding(rtKickPastSeq)){
          rtKickRepairWeldFound = true
        }
      }
  
      return rtKickRepairWeldFound
  }
  
  const gtaUsedOnAllLayers = (cpjSignatures) => {
  
    let gtaUsedOnAll = false
  
    const goodWeldIFSignatures = cpjSignatures.filter(
      s =>
        s.signature.routingType === "WELD INT OR FINAL" && (s.signature.signType === "S" || s.signature.signType === "P") &&
        s.signature.kicked !== "K"
    );
  
    let sig
  
    for(sig of goodWeldIFSignatures){
      const oqes = sig.oqesCollection
        let oqe
        for(oqe of oqes){
          if(oqe.name && oqe.name === "WELD_PROCESS"){
            // if we find gta on a weld process for a weld int of final sign, set the flag to true
            if(oqe.value && oqe.value.toUpperCase().includes("GTA")){ // set it to UpperCase because .includes is case sensitive
              gtaUsedOnAll = true
            }
            // if we have ANY weld int or final signs without gta we set the flag to false, and step out of the loop
            else{
              gtaUsedOnAll = false
              break
            }
          }
        }
    }
    return gtaUsedOnAll
  }
  
  export const determineFinalVTTransition = (cpjSignatures, allSeqSignatures, specialConditions, setTransitionForFinalLayerVT, setDisablePtCondition, setDisableRtRepairCondition, parentOQEsValues, xrefSequence) => {
      let determine60Degree = false
      let determineRepairWelding = false
  
      //DETERMINE: Is GTA Used for all layers? (Check to see if the ‘Procedure’ on the Technique Sheets selected for ALL welding 
      //done prior to this point contains ‘GTA’. If Yes for all layers, then Yes to this question.) 
      console.log("DETERMINING IF GTA USED ON ALL LAYERS")
      if(gtaUsedOnAllLayers(cpjSignatures)){
        console.log("GTA USED ALL LAYERS YES")
        //if Y: is note 4016 invoked?
        if(specialConditions.note4016()){
          console.log("NOTE 4016 YES")
          //if Y: is this opto joint?
          if(specialConditions.opto()){
            //if Y: Determine 60 degree RT ID
            console.log("OPTO YES")
            determine60Degree = true
          }
          else{
            console.log("OPTO NO")
            // Nothing else is required, a Sign will close/sat this record completly
            setTransitionForFinalLayerVT("RECORDS_REVIEW")
          }
        }
        else{ //if N: Determine 60 degree RT ID
          console.log("NOTE 4016 NO")
          determine60Degree = true
        }
      }
      else{ //if N: Determine 60 degree RT ID
        console.log("GTA USED ALL LAYERS NO")
        determine60Degree = true
      }
  
      
      if(determine60Degree){
        console.log("DETERMINING IF 60 DEGREE/NOTE 4042")
        // if it is 60 degree rt
        if(specialConditions.getRTType() === "RT4042"){ //if(specialConditions.note4042()){ changed 12/21/22 to check on RT Type to be more specific than just note 4042. This checks on Rt, Rt Deg, and Jsi remarks
          console.log("60 DEGREE/NOTE 4042 YES")
          setDisablePtCondition(false)
  
          const ptValue = parentOQEsValues.get("ACCESSIBLE_FOR_PT")
          if(ptValue === "YES"){
            console.log("PT VALUE IS YES")
            
            setTransitionForFinalLayerVT("FINAL_PT_MT")
          }
          else if(ptValue === "NO"){
            console.log("PT VALUE IS NO")
            determineRepairWelding = true
          }
        }
        else{
          console.log("60 DEGREE/NOTE 4042 NO")
          determineRepairWelding = true
        }
      }
  
      
      if(determineRepairWelding){
        console.log("DETERMINING IF REPAIR WELDING WAS PERFORMED")
        if(rtKickRepairWelding(cpjSignatures, allSeqSignatures, xrefSequence)){
          console.log("REPAIR WELDING PERFORMED YES")
          // IF WE DETERMINE THAT THE YES/NO RT QUESTION IS GOING TO DETERMINE OUR TRANSITIONING, SET TRANSITION TO "CHECK_RT_REPAIR_OQES" AND WE WILL CHECK LATER IN EXECUTESIGN
          setDisableRtRepairCondition(false)
          setTransitionForFinalLayerVT("CHECK_RT_REPAIR_OQES")
        }
        else{
          console.log("REPAIR WELDING PERFORMED NO")
          setTransitionForFinalLayerVT("RT_SHOOTER")
        }
      }
        
    }
  