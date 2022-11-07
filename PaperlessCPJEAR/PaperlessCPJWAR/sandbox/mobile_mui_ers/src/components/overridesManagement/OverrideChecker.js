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

export const doesNotHaveWeldEngOverride = (badge, routingType, overrides) => {

    let check = true;
    //Check override table records for Active WELD_ENG base on badge and routingType
    overrides && overrides.map(o => {
        if (o.active === "Y" && o.id.badge === badge && o.id.routingType === routingType && o.id.validationType === "WELD_ENG") {
            console.log("Weld Eng Override Found.")
            check = false;
        }
    })

    return check
}