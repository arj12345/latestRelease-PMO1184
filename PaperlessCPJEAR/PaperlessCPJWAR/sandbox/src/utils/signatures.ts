import {
    ErsInfo,
    PolyInstallRequirements,
    SignatureWithOQESAndFiller,
    SignWithOQESRequestParams,
    SpecialConditions
} from "../model";
import {PROCESS_TYPES} from "../constants/Strings";



// RT Conditions – this is what makes something require RT.  Case 4 and 5 can only be partially derived here since it also requires OQE answers
// Case 1:  RT = R and Opto Joint
// Case 2: RT = R and (RT Degrees 360 or 100)   100 is used in P1 N
// Case 3: RT=R and  RT Degrees=60 and (Note 4042 not invoked)
// Case 4: RT=R and RT Degrees=60 and Note 4042 is invoked and (VT Inspector entered ID is not accessible for PT)
// Case 5 Same as Case 4 except the VT Inspector PT is an OQE tied into FINAL PT/MT routing instead of FINAL LAYER VT routing + oqe
function getRTType(info: ErsInfo) {
    const RT = "RT";
    const NOT_RT = "NOTRT";
    const RT4042 = "RT4042";
    let rtType = NOT_RT;

    const rt = info.rtNdt;
    const jointNumber = info.jointNum && info.jointNum.trim();
    const finalJointNumChar = jointNumber.charAt(jointNumber.length - 1)
    const rtDegrees = info.rtdeg && info.rtdeg.trim();
    const ic2 = info.ic2 && info.ic2.trim();  //Used to check for OPTO type
    const jsi1 = info.jsiRemarks1;
    const jsi2 = info.jsiRemarks2;
    const jsi3 = info.jsiRemarks3;
    const allJSIRemarks = jsi1 + jsi2 + jsi3;

    if (rt === "R") {  //First level check for all RT conditions

        if (ic2 === "OPTO" || finalJointNumChar.toUpperCase() === "E") {  //Case 1
            rtType = RT;
        }
        else if (rtDegrees === "360" || rtDegrees === "100") {  //Case 2
            rtType = RT;
        }
        else if ((rtDegrees === "60" || rtDegrees === "060") && !allJSIRemarks.includes("4042")) { //Case 3
            rtType = RT;
        }
        else if ((rtDegrees === "60" || rtDegrees === "060") && allJSIRemarks.includes("4042")) { //Case 4 and 5
            rtType = RT4042;
        }
    }

    return rtType;
}

export function getFillersName (counter: string, label?: string) {
    return `Filler_${counter}${label || ''}`
}

function jsiNoteInvoked(info: ErsInfo, note: string) {
    const jsi1 = info.jsiRemarks1;
    const jsi2 = info.jsiRemarks2;
    const jsi3 = info.jsiRemarks3;
    const allJSIRemarks = jsi1 + jsi2 + jsi3;

    return allJSIRemarks.includes(note);
}

function getOpto(info: ErsInfo) {
    const ic2 = info.ic2 && info.ic2.trim();
    const jointNumber = info.jointNum && info.jointNum.trim();
    const finalJointNumChar = jointNumber.charAt(jointNumber.length - 1);

    return ic2 === "OPTO" || finalJointNumChar.toUpperCase() === "E";
}

export function getSpecialCondition(ersInfo: ErsInfo, allSeqSignatures: any[], cpjSignatures: SignatureWithOQESAndFiller[],
                                    xrefSequence: string, oqes: any) {
    const specialConditions: SpecialConditions = {
        info: ersInfo,
        rtType: getRTType(ersInfo),
        opto: getOpto(ersInfo),
        note4016: jsiNoteInvoked(ersInfo, "4016"),
        note4042: jsiNoteInvoked(ersInfo, "4042")
    }
}

export function getExclusionInspectionForNextStateRequest(processType: string, bayDesignReqs?: PolyInstallRequirements | null) {
    let exclusionInspection = false;
    if (processType === PROCESS_TYPES.LEADP1 && bayDesignReqs) {
        //exclusionInspection = bayDesignReqs.polyInstallReq
    }
    return exclusionInspection;
}
