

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

export default function checkForJointType(json) {
    let jointType = "Unknown"
    if (json.Info.ic1) {
        jointType = json.Info.ic1.trim()
        if (jointType === "P2") {
            if (checkIfJointNumberEndsWithE(json.jointNum.trim())
                || checkLeadTrade(json.Info.leadTrade.trim())
                || checkNDTForVT(json.Info)
                || checkIC2ForOPTO(json.Info.ic2.trim())) {
                jointType = "Other"
            }
        }
        else if (jointType === "NSI-854" ||
            jointType === "NSI-834" ||
            json.Info.ic2.trim() === "NSI-855") {
            jointType = "Lead/Poly"
        }
        else {
            jointType = "Other"
        }
    }
    return jointType
}