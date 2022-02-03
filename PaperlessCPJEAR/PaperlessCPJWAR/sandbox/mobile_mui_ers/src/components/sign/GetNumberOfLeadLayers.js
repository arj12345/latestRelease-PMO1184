import axios from "axios";
import { CREDS_LOCAL, LEADF1, LEADL3, LEADP1, MOBILE_ERS_BASE } from "../../Constants";
import notify, { ERROR } from "../alerts/notifier";
import getRelatedXREFAndSeqAtStatusLevel from "../helpers/GetRelatedXREFAtStatusLevel";

function handleF1(signatures) {
    
    for (let i = 0; i < signatures.length; i++) {
        //Need to account for P (Prevs) as well from CC.  Whether S or P there should always be at most one valid un kicked record else it is in a corrupted state.
        if ((signatures[i].signature.signType === "S" || signatures[i].signature.signType === "P") && signatures[i].signature.kicked === null && signatures[i].signature.routingType === "SHEET FAB RTI") {
            const oqes = signatures[i].oqes
            for (let j = 0; j < oqes.length; j++) {
                if (oqes[j].id.name.includes("NUMBER_OF_LAYERS")) {
                    return oqes[j].value
                }
            }

        }
    }
}

async function handleL3(relatedXrefs, errorMessages) {
    let numberOfLayers = 0
    if (relatedXrefs && relatedXrefs.length > 0) {
        const relatedP1 = getRelatedXREFAndSeqAtStatusLevel("P1", relatedXrefs)
        if (relatedP1.length > 0) {
            numberOfLayers = 1
        }
        else {
            const relatedF1 = getRelatedXREFAndSeqAtStatusLevel("F1", relatedXrefs)
            if (relatedF1.length > 1) {
                //cant determine which related level 1 layer to use. produce an error
                if (errorMessages) {
                    errorMessages.current.push("There are multiple related F1 status level XREFs. Can not determine which to use.")
                }
                notify("There are multiple related F1 status level XREFs. Can not determine which to use.", ERROR, 5000)
            }
            else {
                const xref = relatedF1[0].xref
                const sequence = relatedF1[0].seq

                const response = await axios.get(`${MOBILE_ERS_BASE}/getNumberOfLeadLayers/${xref}/${sequence}`, CREDS_LOCAL);
                numberOfLayers = await response.data.data;
                console.log("Number of Lead Layers: " + numberOfLayers)
            }
        }
    }

    if (numberOfLayers === 0) {
        if (errorMessages) {
            errorMessages.current.push("Failed to get layers from level 1 xref. Please double check to make sure it has been signed through.")
        }
        notify("Failed to get layers from level 1 xref. Please double check to make sure it has been signed through.", ERROR, 5000)
    }

    return numberOfLayers;
}

export default function getNumberOfLeadLayers(relatedXrefs, signatures, processType, errorMessages) {
    switch (processType) {
        case LEADP1:
            return 1
            break
        case LEADF1:
            return handleF1(signatures)
            break
        case LEADL3:
            return handleL3(relatedXrefs, errorMessages)
            break
        default:
    }



}