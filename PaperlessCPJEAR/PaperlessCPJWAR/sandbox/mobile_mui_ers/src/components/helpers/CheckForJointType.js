import { OTHER, P1, P2, POLY } from "../../Constants";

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

export function checkForJointType(json) {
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

const newportNews = (leadTrade) => {

    const firstLeadTradeNumber = leadTrade && parseInt(leadTrade.charAt(0))

    //If lead trade starts with number zero then it is a NNS hull
    if (firstLeadTradeNumber === 0) {
        return true;
    }

    return false
}

const excludedP2Rules = (jointNum, leadTrade, Info, IC2) => {

    let check = false;

    if (checkIfJointNumberEndsWithE(jointNum && jointNum.trim())
        || checkLeadTrade(leadTrade)
        || checkNDTForVT(Info)
        || checkIC2ForOPTO(IC2)) {
        check = true;
    }

    return check;
}

const shieldingType = (IC2) => {
    let check = false;

    if (IC2.startsWith("NSI-855") || IC2.startsWith("NSI855") || IC2.startsWith("NSI 855")) {
        check = true;
    }

    return check;
}

const polyProcessType = (IC1) => {

    let check = false;
    if (IC1.startsWith("NSI-854") || IC1.startsWith("NSI854") || IC1.startsWith("NSI 854")) {
        check = true;
    }

    return check;
}

const leadProcessType = (IC1) => {

    let check = false;

    if (IC1.startsWith("NSI-834") || IC1.startsWith("NSI834") || IC1.startsWith("NSI 834")) {
        check = true;
    }
    return check;
}

const getLeadType = (secondaryId) => {

    let statusLevel = ""
    debugger
    if (secondaryId) {
        statusLevel = secondaryId.trim().slice(-2)
    }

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
            console.error("Secondary ID Status Level could not be determined.  Return Unknown Type")
            return "Unknown"
    }
}

export default function getProcessType(Info, jointNum) {

    let jointType = OTHER   //OTHER is currently representative of Structural XREFs.  Anything not considered CPJ (P1, P2), POLY or LEAD.

    const IC1 = Info.ic1 && Info.ic1.trim()
    const IC2 = Info.ic2 && Info.ic2.trim();
    const leadTrade = Info.leadTrade && Info.leadTrade.trim();

    // P1 exclusion rules are if hull is Newport News then set to Other.  Opto rules do not apply to P1.  If P1 Nuclear defined by IC1 = 278 then 
    // set to Other and treat like Structural
    if (IC1 === P1) {
        !(newportNews(leadTrade)) && (jointType = P1)
    }
    else if (IC1 === P2 && (checkNDTForVT(Info) || checkIC2ForOPTO(IC2))) {  //CGOLD-1988  Special cases where IC1 equals P2 but we will treat XREF like P1 Non Nuc with NDT and Opto checks.
        jointType = P1;
    }
    //Check and set P2 type XREFS unless exclusion rule applies
    else if (IC1 === P2 && !excludedP2Rules(jointNum, leadTrade, Info, IC2)) {
        jointType = P2
    }
    //Shielding XREFS can ethier be POLY or one of 7 LEAD types
    else if (shieldingType(IC2)) {
        //its a sheilding joint. which kind
        IC1 && polyProcessType(IC1) && (jointType = POLY);

        IC1 && leadProcessType(IC1) && (jointType = getLeadType(Info.secondaryId));
    }

    console.log(`%cProcess Type is ${jointType}`, 'color: #fff; background: #1e90ff; padding: 4px');
    // alert(`Process Type is ${jointType}`);

    return jointType
}