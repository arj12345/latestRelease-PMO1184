export const checkForCornerstoneOverride = (badge, routingType, overrides) => {

    let i
    for (i of overrides) {
        if (i.active === "Y" && i.id.badge === badge && i.id.routingType === routingType && i.id.validationType === "CORNERSTONE") {
            return true
        }
    }

    return false
}

export const checkForEditorialOverride = (badge, routingType, overrides) => {

    let i
    for (i of overrides) {
        if (i.active === "Y" && i.id.badge === badge && i.id.routingType === routingType && i.id.validationType === "EDITORIAL") {
            return true
        }
    }

    return false
}

export const checkForWeldEngOverride = (badge, routingType, overrides) => {

    let i
    for (i of overrides) {
        if (i.active === "Y" && i.id.badge === badge && i.id.routingType === routingType && i.id.validationType === "WELDING ENGINEERING") {
            console.log("Weld Eng Override Found.")
            return true
        }
    }

    return false
}

export const checkForSuperIntendentOverride = (badge, overrides) => {

    let i
    for (i of overrides) {
        if (i.active === "Y" && i.id.badge === badge && i.id.routingType === "CUT CHIT" && i.id.validationType === "SUPER INTENDENT") {
            return true
        }
    }

    return false
}

export const checkForMicPart1Override = (badge, overrides) => {

    let i
    for (i of overrides) {
        if (i.active === "Y" && i.id.badge === badge && i.id.routingType === "FIT" && i.id.validationType === "MIC PART 1") {
            return true
        }
    }

    return false
}

export const checkForMicPart2Override = (badge, overrides) => {

    let i
    for (i of overrides) {
        if (i.active === "Y" && i.id.badge === badge && i.id.routingType === "FIT" && i.id.validationType === "MIC PART 2") {
            return true
        }
    }

    return false
}

//Disabled for CGOLDM-2183. Customer has stated that this feature
//is no longer required.
// export const checkForSupervisorOverride = (badge, routingType, overrides) => {

//     let i
//     for (i of overrides) {
//         if (i.active === "Y" && i.id.badge === badge && i.id.routingType === routingType && i.id.validationType === "SUPERVISOR") {
//             console.log("Supervisor Override Found.")
//             return true
//         }
//     }

//     return false
// }