export const determineFinalSignForLayer = (signatures, currentLayer) =>{
    let isFinalSignForLayer = false
    let signsForCurrentLayer = 0
    let weldCount = ""
    //let welderCountMatches = true

    // loop through the signatures, and find (for the current layer) how many are valid signs
    let sig

    // need to filter down signatures to be just S, P and kicked = null
    const weldIntOrFinalLayerSignatures = signatures.filter(sig => (sig.signature.subRoute == currentLayer && (sig.signature.signType == "P" || sig.signature.signType == "S") && sig.signature.kicked == null));


    for(sig of weldIntOrFinalLayerSignatures){
        let layer = ""
        // check the welder count in the oqes, and based on that determine if we can show the final sign for layer oqe

        if(sig.oqesCollection){
            let oqe
            for(oqe of sig.oqesCollection){
                if(oqe.collectionName === "WELD INT OR FINAL"){
                    if(oqe.name === "WELD_LAYER"){
                        layer = oqe.value
                    }
                    else if(oqe.name === "WELDER_COUNT"){
                        weldCount = oqe.value
                    }
                }
            }
        }

        if(layer && layer === currentLayer){
            signsForCurrentLayer++
        }
    }

    // if welder count is 3, and there are 2 valid signs for this layer, then we can show the final sign for layer oqe
    if(signsForCurrentLayer === (parseInt(weldCount) - 1)){
        isFinalSignForLayer = true
    }

    return isFinalSignForLayer
}


// use this to check if there are any signs yet on the layer.. if there are none, then we need to apply the logic to hide or show oqe based on welder count being 1
export const checkForExistingSignsOnLayer = (signatures, currentLayer) =>{
    let doSignaturesExistForLayer = false

    // need to filter down signatures to be just S, P and kicked = null
    const weldIntOrFinalLayerSignatures = signatures.filter(sig => (sig.signature.subRoute == currentLayer && (sig.signature.signType == "P" || sig.signature.signType == "S") && sig.signature.kicked == null));

    console.log("WELD INT OR FINAL SIGNS LENGTH = " + weldIntOrFinalLayerSignatures.length)

    if(weldIntOrFinalLayerSignatures && weldIntOrFinalLayerSignatures.length>0){
        doSignaturesExistForLayer = true
    }

    return doSignaturesExistForLayer

}

export const hideFinalLayer = (oqe, currentRouting, signatures, currentLayer, currentWeldCountValue, intInspectionValue) => {
    let hideMe = true

    if(currentRouting === "WELD INT OR FINAL" && oqe.oqe === "FINAL_LAYER"){

        if(checkForExistingSignsOnLayer(signatures, currentLayer)){

            if(determineFinalSignForLayer(signatures, currentLayer)){
                hideMe = false
            }
        }
        // if there are no signs yet for this layer, only show this oqe if weld count is 1
        else if(currentWeldCountValue === "1"){
            hideMe = false
        }
    }
    else if(currentRouting === "WELD INT OR FINAL" && oqe.oqe === "INT_INSPECTION"){
        if(intInspectionValue){
            console.log("FOUND INT INSPECTION VALUE TRUE")
            if(checkForExistingSignsOnLayer(signatures, currentLayer)){

                if(determineFinalSignForLayer(signatures, currentLayer)){
                    hideMe = false
                }
            }
            // if there are no signs yet for this layer, only show this oqe if weld count is 1
            else if(currentWeldCountValue === "1"){
                hideMe = false
            }
        }
    }
    else{
        hideMe = false
    }


    return hideMe
}

export const doesWelderCountMatch = (signatures, currentLayer, welderCount) =>{
    let weldCount = ""

    const weldIntOrFinalLayerSignatures = signatures.filter(sig => (sig.signature.subRoute == currentLayer && (sig.signature.signType == "P" || sig.signature.signType == "S") && sig.signature.kicked == null));

    let sig
    
    for(sig of weldIntOrFinalLayerSignatures){
        // check the welder count in the oqes, and based on that determine if we can show the final sign for layer oqe

        if(sig.oqesCollection){
            let oqe
            for(oqe of sig.oqesCollection){
                if(oqe.collectionName === "WELD INT OR FINAL"){
                    if(oqe.name === "WELDER_COUNT"){
                        weldCount = oqe.value
                    }
                }
            }
        }
    }

    
    if(weldIntOrFinalLayerSignatures.length === 0){ // if there are no signs on this layer yet, there is nothing to compare to
        return true
    }
    else if(weldCount !== welderCount){
        return false
    }
    else{
        return true
    }
}