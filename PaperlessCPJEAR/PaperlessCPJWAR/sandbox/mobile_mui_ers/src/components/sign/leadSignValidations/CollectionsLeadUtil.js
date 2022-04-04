
//Check percent value on this OQE to make sure it is <= 10%
//CGOLDM-1872
export const validatePercentUnbound = (oqeCollections, errorMessages) => {

    let pass = true;

    if (oqeCollections) {
        // console.log(oqeCollections)
        const precentUnbounds = oqeCollections.filter(oqe => (oqe.name.startsWith("PERCENT_UNBD")))
        
        precentUnbounds && precentUnbounds.map(percentUNBD => {

            console.log(percentUNBD)
            if (parseInt(percentUNBD.value) > 10) {
                errorMessages.current.push(`${percentUNBD.value}% ${percentUNBD.name} (Percent Unbound) cannot be greater than 10%`)
                pass = false;
            }
        })
    }

    return pass;
}

export const getCollectionMembers = (additionalRequirements) => {

    let collectionMembers = [];

    if (additionalRequirements) {
        let json = JSON.parse(additionalRequirements)
        if (json.collectionMembers) {
            collectionMembers = json.collectionMembers;
        }

    }

    return collectionMembers;
}

export const getCollectionType = (additionalRequirements) => {

    let collectionType = [];

    if (additionalRequirements) {
        let json = JSON.parse(additionalRequirements)
        if (json.collectionType) {
            collectionType = json.collectionType;
        }

    }

    return collectionType;
}

export const getSpecialRules = (additionalRequirements) => {

    let specialRules = [];

    if (additionalRequirements) {
        let json = JSON.parse(additionalRequirements)
        if (json.specialRules) {
            specialRules = json.specialRules;
        }

    }

    return specialRules;
}

export const getRelatedJoints = (relatedXREFS) => {

    let joints = [];

    if (relatedXREFS) {
        relatedXREFS.map(xref => {

            // console.log(JSON.stringify(xref))

            if (xref.level === "4") {
                joints.push(xref)
            }
        })
    }

    return joints;
}

export const getLayerMembers = (numberOfLayers) => {

    let layerMembers = [];

    for (let layer = 1; layer <= numberOfLayers; layer++) {
        layerMembers.push(`Layer ${layer}`)
    }

    console.log("Layer Members: " + layerMembers)

    return layerMembers;
}


// R/B (Y/N) – (only applicable for C4 from secondary id) only for retainer bar  R/B
// <.03 Gap (Y/N)  (only applicable for C4 from secondary id)  = GAP
// Fit Gap (Y/N) (only applicable for F4 from secondary id) = FIT_GAP
export const getHideSpecialLeadCase = (member, oqe) => {

    let hide = false;

    const secondaryID = member && member.secId;  //This is the actual sec ID of the current Joint 

    // console.log(secondaryID)
    // console.log(oqe.additionalRequirements)
    // console.log(oqe.oqe)

    const specialRules = getSpecialRules(oqe.additionalRequirements);

    const action = specialRules.length > 0 && specialRules[0].action
    const secondaryIDNot = specialRules.length > 0 && specialRules[0].secondaryIDNot

    if (secondaryID && !secondaryID.includes(secondaryIDNot) && action === "DISABLE") {
        // console.log(`Disable and Hide ${oqe.oqe}`)
        hide = true;
    }

    return hide;
}

export const getChildsParent = (additionalRequirements) => {

    let collectionParent = [];

    if (additionalRequirements) {
        let json = JSON.parse(additionalRequirements)
        json.collectionParent && (collectionParent = json.collectionParent)
    }
    return collectionParent;
}
