import { POLY, LEAD, P2 } from "../../Constants"

function checkIfJointNumberEndsWithE(jointNumber) {
    const finalChar = jointNumber.charAt(jointNumber.length - 1)
    if (finalChar.toUpperCase() === "E") {
        return true
    }
    else {
        return false
    }
}

function checkNDTForVT(info) {
    let check = false
    const ndtFields = [info.fiveXfinal, info.fiveXroot, info.mtfinal, info.mtroot, info.rt, info.ut, info.vtroot]
    const vtFinal = info.vtfinal
    for (let i = 0; i < ndtFields.length; i++) {
        if (ndtFields[i].trim().length !== 0) {
            check = true
            break
        }
    }
    if (vtFinal.trim() !== "VT") {
        check = true
    }
    return check
}

//if not 1-9 is newport news in lead trade
function checkLeadTrade(leadTrade) {
    const firstChar = leadTrade.charAt(0)
    let check = true
    for (let i = 1; i < 10; i++) {
        if (i.toString() === firstChar) {
            check = false
            break
        }
    }
    return check
}

function checkIC2ForOPTO(ic2) {
    let check = false
    if (ic2 === "OPTO") {
        check = true
    }
    return check
}

function checkForLeadType(statusLevel) {
    switch (statusLevel) {
        case "F1":
            return "LEADF1"
            break
        case "P1":
            return "LEADP1"
            break
        case "L3":
            return "LEADL3"
            break
        case "C4":
            return "LEADC4"
            break
        case "F4":
            return "LEADF4"
            break
        case "B4":
            return "LEADB4"
            break
        case "L6":
            return "LEADL6"
            break

        default:
            return "Unknown"

    }
}

export default function checkForJointType(json) {
    let jointType = "Other"
    if (json.Info.ic1) {
        jointType = json.Info.ic1.trim()
        if (jointType === P2) {
            if (checkIfJointNumberEndsWithE(json.jointNum.trim())
                || checkLeadTrade(json.Info.leadTrade.trim())
                || checkNDTForVT(json.Info)
                || checkIC2ForOPTO(json.Info.ic2.trim())) {
                jointType = "Other"
            }
        }
        else if (json.Info.ic2.trim().startsWith("NSI-855") || json.Info.ic2.trim().startsWith("NSI855") || json.Info.ic2.trim().startsWith("NSI 855")) {
            //its a sheilding joint. which kind
            if (jointType.startsWith("NSI-854") || jointType.startsWith("NSI854") || jointType.startsWith("NSI 854")) {
                jointType = POLY
            }
            else if (jointType.startsWith("NSI-834") || jointType.startsWith("NSI834") || jointType.startsWith("NSI 834")) {
                const secID = json.Info.secondaryId
                let statusLevel = ""
                if (secID) {
                    statusLevel = secID.trim().slice(-2)
                }
                jointType = checkForLeadType(statusLevel)
            }
        }
        else {
            jointType = "Other"
        }
    }
    return jointType
}