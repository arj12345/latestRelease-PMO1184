  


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
      const nonGtaFound = false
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