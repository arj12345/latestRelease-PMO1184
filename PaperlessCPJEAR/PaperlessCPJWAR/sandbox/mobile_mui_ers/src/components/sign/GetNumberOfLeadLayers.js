import { POLY, LEAD, P2, EBDT_BASE, MOBILE_ERS_BASE, CREDS_LOCAL, LEADP1, LEADF1 } from "../../Constants"
import axios from "axios";
import getRelatedXREFAndSeqAtStatusLevel from "../helpers/GetRelatedXREFAtStatusLevel"
import showMessage from "../alerts/ERSAlerts"
import {ERROR} from "../alerts/notifier"
import notify from "../alerts/notifier"


export default async function getNumberOfLeadLayers(relatedXrefs, currentXREF, currentSeq, processType, errorMessages) {
    debugger
    let numberOfLayers = 0
    let relatedF1

    if (processType === LEADP1) {
        return 1
    }
    else if (processType === LEADF1) {
        relatedF1 = [({
            xref: currentXREF,
            seq: currentSeq
        })]
    }
    else {
        relatedF1 = getRelatedXREFAndSeqAtStatusLevel("F1", relatedXrefs)
    }

    if (relatedF1.length === 0) {
        const relatedP1 = getRelatedXREFAndSeqAtStatusLevel("P1", relatedXrefs)
        if (relatedP1.length > 0) {
            numberOfLayers = 1
        }
    } else {
        if (relatedF1.length > 1) {
            //cant determine which related level 1 layer to use. produce an error
            if (errorMessages) {
                errorMessages.current.push("There are multiple related F1 status level XREFs. Can not determine which to use.")
            }
            notify("There are multiple related F1 status level XREFs. Can not determine which to use.", ERROR, 500)
        }
        else {
            const xref = relatedF1[0].xref
            const sequence = relatedF1[0].seq

            const response = await axios.get(`${MOBILE_ERS_BASE}/getNumberOfLeadLayers/${xref}/${sequence}`, CREDS_LOCAL);
            numberOfLayers = await response.data.data;
            console.log("Number of Lead Layers: " + numberOfLayers)
        }
    }
    if (numberOfLayers === 0) {
        if (errorMessages) {
            errorMessages.current.push("Failed to get layers from level 1 xref. Please double check to make sure it has been signed through.")
        }
        notify("Failed to get layers from level 1 xref. Please double check to make sure it has been signed through.", ERROR, 500)
    }

    return numberOfLayers;
}