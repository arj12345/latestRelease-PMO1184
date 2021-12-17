import { POLY, LEAD, P2, EBDT_BASE } from "../../Constants"


export default function getRelatedXREF(statusLevel, relatedXREFS) {
    let statusLevelXrefs = [];

    if (relatedXREFS) {
        relatedXREFS.map(xref => {

            // console.log(JSON.stringify(xref))

            if (xref.level === statusLevel) {
                statusLevelXrefs.push(xref.joint)
            }
        })
    }

    return statusLevelXrefs;
}