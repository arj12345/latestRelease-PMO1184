import { POLY, LEAD, P2, EBDT_BASE, MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants"
import axios from "axios";
import getRelatedXREFAndSeqAtStatusLevel from "../helpers/GetRelatedXREFAtStatusLevel"


export default async function getNumberOfLeadLayers(relatedXrefs) {
    debugger
    let numberOfLayers = 0

    const relatedF1 = getRelatedXREFAndSeqAtStatusLevel("F1", relatedXrefs)
    if (relatedF1.length === 0) {
        const relatedP1 = getRelatedXREFAndSeqAtStatusLevel("P1", relatedXrefs)
        if (relatedP1.length > 0) {
            numberOfLayers = 1
        }
    } else {
        if (relatedF1.length > 1) {

        }
        else {
            const xref = relatedF1[0].xref
            const sequence = relatedF1[0].seq

            const response = await axios.get(`${MOBILE_ERS_BASE}/getNumberOfLeadLayers/${xref}/${sequence}`, CREDS_LOCAL);
            numberOfLayers = await response.data.data;
            console.log("Number of Lead Layers: " + numberOfLayers)
        }
    }

    return numberOfLayers;
}