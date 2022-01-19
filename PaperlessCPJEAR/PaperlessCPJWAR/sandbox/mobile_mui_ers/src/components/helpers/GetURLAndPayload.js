import { POLY, LEAD, P2, EBDT_BASE } from "../../Constants"
import {polyOrLead} from "../helpers/processTypeCheck";


export default function getURLAndPayload(jointType, xref, sequence, cpjStatus, nextJob) {
    let url = ""
    let payload

    

    if (jointType === P2) {
        url = EBDT_BASE + "/rest/cpj/routing";

        payload = {
            xref: xref,
            seq: sequence,
            cpj_status: cpjStatus,
            next_job: nextJob
        };
    }
    else if (polyOrLead(jointType)) {
        url = EBDT_BASE + "/rest/shielding/poly/routing";
        //url = "https://ebdt-dev.ebnet.gdeb.com/rest/shielding/poly/routing"

        payload = {
            xref: xref,
            seq: sequence,
            next_job: nextJob
        };
    }

    else {

    }

    const dataPackage = {
        url: url,
        payload: payload
    }
    return dataPackage
}