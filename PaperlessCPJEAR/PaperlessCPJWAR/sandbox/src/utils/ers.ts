import { ErsDetails, Info } from "../model";
import { PROCESS_TYPES } from "../constants/Strings";

export  const isNewportNews = (leadTrade: string) => {

    const firstLeadTradeNumber = leadTrade && parseInt(leadTrade.charAt(0))

    //If lead trade starts with number zero then it is a NNS hull
    if (firstLeadTradeNumber === 0) {
        return true;
    }

    return false
}

export function checkNDTForVT(info: Info) {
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

export function checkIC2ForOPTO(ic2: string) {
    let check = false
    if (ic2 === "OPTO") {
        check = true
    }
    return check
}

function checkIfJointNumberEndsWithE(jointNumber: string) {
    const finalChar = jointNumber.charAt(jointNumber.length - 1)
    if (finalChar.toUpperCase() === "E") {
        return true
    }
    else {
        return false
    }
}

//if not 1-9 is newport news in lead trade
function checkLeadTrade(leadTrade: string) {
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



export const excludedP2Rules = (jointNum: string, leadTrade: string, Info: Info, IC2: string) => {

    let check = false;

    if (checkIfJointNumberEndsWithE(jointNum && jointNum.trim())
        || checkLeadTrade(leadTrade)
        || checkNDTForVT(Info)
        || checkIC2ForOPTO(IC2)) {
        check = true;
    }

    return check;
}

const shieldingType = (IC2: string) => {
    let check = false;

    if (IC2.startsWith("NSI-855") || IC2.startsWith("NSI855") || IC2.startsWith("NSI 855")) {
        check = true;
    }

    return check;
}

const polyProcessType = (IC1: string) => {

    let check = false;
    if (IC1.startsWith("NSI-854") || IC1.startsWith("NSI854") || IC1.startsWith("NSI 854")) {
        check = true;
    }

    return check;
}

const leadProcessType = (IC1: string) => {

    let check = false;

    if (IC1.startsWith("NSI-834") || IC1.startsWith("NSI834") || IC1.startsWith("NSI 834")) {
        check = true;
    }
    return check;
}

const getLeadType = (secondaryId: string) => {

    let statusLevel = ""
    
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





export const allLEADTypes = (processType: string) => {

     let correctProcess = false;
    
    switch (processType) {
        case PROCESS_TYPES.LEAD:
            correctProcess=true;
            break;
        case PROCESS_TYPES.LEADF1:
            correctProcess=true;
            break;
        case PROCESS_TYPES.LEADP1:
            correctProcess=true;
            break;
        case PROCESS_TYPES.LEADL3:
            correctProcess=true;
            break;
        case PROCESS_TYPES.LEADC4:
            correctProcess=true;
            break;
        case PROCESS_TYPES.LEADF4:
            correctProcess=true;
            break;
        case PROCESS_TYPES.LEADB4:
            correctProcess=true
            break
        case PROCESS_TYPES.LEADL6:
            correctProcess=true;
            break;
        default:
            break;
    }
    
    return correctProcess;
    } 

export default function getProcessType(ersDetails: ErsDetails) {

    let jointType = PROCESS_TYPES.OTHER   //OTHER is currently representative of Structural XREFs.  Anything not considered CPJ (P1, P2), POLY or LEAD.

    const IC1 = ersDetails.Info.ic1?.trim();
    const IC2 = ersDetails.Info.ic2?.trim();

    const leadTrade = ersDetails.Info.leadTrade?.trim();

    // P1 exclusion rules are if hull is Newport News then set to Other.  Opto rules do not apply to P1.  If P1 Nuclear defined by IC1 = 278 then 
    // set to Other and treat like Structural
    if (IC1 === PROCESS_TYPES.P1) {
        !(isNewportNews(leadTrade)) && (jointType = PROCESS_TYPES.P1)
    }
    else if (IC1 === PROCESS_TYPES.P2 && (checkNDTForVT(ersDetails.Info) || checkIC2ForOPTO(IC2))) {  //CGOLD-1988  Special cases where IC1 equals P2 but we will treat XREF like P1 Non Nuc with NDT and Opto checks.
        jointType = PROCESS_TYPES.P1;
    }
    //Check and set P2 type XREFS unless exclusion rule applies
    else if (IC1 === PROCESS_TYPES.P2 && !excludedP2Rules(ersDetails.jointNum, leadTrade, ersDetails.Info, IC2)) {
        jointType = PROCESS_TYPES.P2
    }
    //Shielding XREFS can ethier be POLY or one of 7 LEAD types
    else if (shieldingType(IC2)) {
        //its a sheilding joint. which kind
        IC1 && polyProcessType(IC1) && (jointType = PROCESS_TYPES.POLY);

        IC1 && leadProcessType(IC1) && (jointType = getLeadType(ersDetails.Info.secondaryId));
    }

    // console.log(`%cProcess Type is ${jointType}`, 'color: #fff; background: #1e90ff; padding: 4px');
    // alert(`Process Type is ${jointType}`);

    return jointType;
}

//Function to help convert DB timestamp to a more user friendly UI date and time.  This applies to CPJ DB records only and not ERS timestamps.
export const convertUTCDateToLocalDate = (dateString: string) => {
    const date = new Date(dateString)

    const localDate = new Date(
        date.getTime() + date.getTimezoneOffset() * 60 * 1000
    );

    const offset = date.getTimezoneOffset() / 60;
    const hours = date.getHours();

    localDate.setHours(hours + offset);
    const intlDateTime = new Intl.DateTimeFormat('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }).format(localDate)
    // console.log(intlDateTime)

    return intlDateTime;
};

export const getOverrideTypesForProcessType = (processType: string) => {

    //Override types. Name is what's displayed in the UI. Value must match
    //value appended to OVERRIDE in the corresponding permission ACTION value.
    //E.g. the Cornerstone override permission's ACTION value is OVERRIDE_CORNERSTONE,
    //so the Cornerstone Override must have value: "CORNERSTONE"

    //Universal override types.
    const overrideTypes = [
        {
            name: "CORNERSTONE",
            value: "CORNERSTONE"
        },
        {
            name: "EDITORIAL",
            value: "EDITORIAL"
        }
    ];

    //P1-specific override types
    if(processType === PROCESS_TYPES.P1){

        //For CGOLDM-2100 - New RT Kick Validation Override Needed If Welding Eng Required
        overrideTypes.push(
            {
                name: "WELDING ENGINEERING",
                value: "WELDING ENGINEERING"
            }
        );

        // If a user selects "Other" for a cut chit reason, this override is required for them to execute the cut chit
        overrideTypes.push(
            {
                name: "SUPER INTENDENT",
                value: "SUPER INTENDENT"
            }
        );

        overrideTypes.push(
            {
                name: "MIC PART 1",
                value: "MIC PART 1"
            }
        );

        overrideTypes.push(
            {
                name: "MIC PART 2",
                value: "MIC PART 2"
            }
        );

        //Added for CGOLDM-2112. Required to allow a non-standard NDT Procedure
        //to be used for any route step that has an NDT Procedure OQE
        //Disabled for CGOLDM-2183. Customer has stated that this feature
        //is no longer required.
        // overrideTypes.push(
        //   {
        //     name: "SUPERVISOR",
        //     value: "SUPERVISOR"
        //   }
        // );
    }



    return overrideTypes
}
