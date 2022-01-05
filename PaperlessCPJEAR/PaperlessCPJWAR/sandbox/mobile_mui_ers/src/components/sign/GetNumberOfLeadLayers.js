import { POLY, LEAD, P2, EBDT_BASE, MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants"
import axios from "axios";

async function getLeadLayersFromDatabase(xref, sequence) {
    const url = `${MOBILE_ERS_BASE}/getNumberOfLeadLayers/${xref}/${sequence}`;
    axios
        .get(url, CREDS_LOCAL)
        .then(response => {
            console.log(response)
            return response.data.data;
        })
        .catch(function (error) {
            console.log(error);
        });
}

export default async function getNumberOfLeadLayers(statusLevelXrefs) {
    let numberOfLayers = 0
    if (statusLevelXrefs && statusLevelXrefs.length > 0) {
        if (statusLevelXrefs.length > 1) {

        }
        else {
            const xref = statusLevelXrefs[0]
            const sequence = "01"

            const response = await axios.get(`${MOBILE_ERS_BASE}/getNumberOfLeadLayers/${xref}/${sequence}`, CREDS_LOCAL);
            numberOfLayers = await response.data.data;
            console.log(numberOfLayers)
        }
    }
    else {
        //no relatede xrefs found, show an error
    }
    return numberOfLayers;
}