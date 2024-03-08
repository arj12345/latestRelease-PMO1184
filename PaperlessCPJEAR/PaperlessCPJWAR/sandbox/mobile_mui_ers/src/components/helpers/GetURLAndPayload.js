import { POLY, LEAD, P1, P2, EBDT_BASE } from "../../Constants"
import {poly, allLEADTypes} from "../helpers/processTypeCheck";


export default function getURLAndPayload(jointType, xref, sequence, cpjStatus, nextJob) {
    let url = ""
    let payload

    

    if (jointType === P2 || jointType === P1) {
        url = EBDT_BASE + "/rest/cpj/routing";

        payload = {
            xref: xref,
            seq: sequence,
            cpj_status: cpjStatus,
            next_job: nextJob
        };
    }
    else if (poly(jointType)) {
        url = EBDT_BASE + "/rest/shielding/poly/routing";

        payload = {
            xref: xref,
            seq: sequence,
            next_job: nextJob
        };
    }
    else if (allLEADTypes(jointType)) {
        url = EBDT_BASE + "/rest/shielding/lead/routing";
        
        payload = {
            xref: xref,
            seq: sequence,
            next_job: nextJob
        };
    }


    const dataPackage = {
        url: url,
        payload: payload
    }
    return dataPackage
}