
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

//CGOLDM-1969.  Special Scenario for F4 Joint hide/show enable/disabling features
// 2. For Final Damage VT Inspection step of an L6 process:
// When Calk Joints on Three Sides (C4 on 3 joints) and then the Fourth joint is an F4:
// For the fourth joint, should show Less than 0.03 gap OQE to the F4 signoff (yes or no).
// If the answer to the 0.03 gap yes or no is No then the next question should be "Fit Gap Per Drawing?" (yes or no). If the answer to that question is Yes, then it is ok. (Need validation that the answer must be Yes for the per drawing question.)
export const determinSpecialLeadL6Scenario = 
(relatedXREFS) => {

    let specialScenario = false;
    let jointC4Count = 0;
    let joinF4Count = 0;

    if (relatedXREFS) {
        relatedXREFS.map(xref => {
            const secondaryID = xref.secId;
            secondaryID.includes("C4") && jointC4Count++
            secondaryID.includes("F4") && joinF4Count++
        })
    }

    console.log(`C4 Count: ${jointC4Count} F4 Count: ${joinF4Count}`)

    if (joinF4Count === 1 && jointC4Count === 1) {
        specialScenario = true;
    }

    return specialScenario;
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
// Requirements updated 4/25/22 for special F4 scenario 
// CGOLDM-1969.  Special Scenario for F4 Joint hide/show enable/disabling features
// 2. For Final Damage VT Inspection step of an L6 process:
// When Calk Joints on Three Sides (C4 on 3 joints) and then the Fourth joint is an F4:
// For the fourth joint, should show Less than 0.03 gap OQE to the F4 signoff (yes or no).
// If the answer to the 0.03 gap yes or no is No then the next question should be "Fit Gap Per Drawing?" (yes or no). If the answer to that question is Yes, then it is ok. (Need validation that the answer must be Yes for the per drawing question.)
export const getHideSpecialLeadCase = (member, oqe, specialJointF4Scenario) => {

    let hide = false;

    const secondaryID = member && member.secId;  //This is the actual sec ID of the current Joint 

    console.log(secondaryID)
    // console.log(oqe.additionalRequirements)
    console.log(oqe.oqe)
    if (specialJointF4Scenario && oqe.oqe === "GAP") {  //Don't hide the GAP <.03 oqe per additonalRequirements json structure if special scenario is in play.
        // console.log(oqe.oqe)  
    }
    else if (specialJointF4Scenario && oqe.oqe === "FIT_GAP") {
        hide = true;
    }
    else if (!specialJointF4Scenario && oqe.oqe === "FIT_GAP_PER_DRAWING") {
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

export const getChildsParent = (additionalRequirements) => {

    let collectionParent = [];

    if (additionalRequirements) {
        let json = JSON.parse(additionalRequirements)
        json.collectionParent && (collectionParent = json.collectionParent)
    }
    return collectionParent;
}
