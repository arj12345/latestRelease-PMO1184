import { POLY, LEAD, P2, EBDT_BASE } from "../../Constants"


export default function getRelatedXREFAtStatusLevel(statusLevel, relatedXREFS) {
    let statusLevelXrefs = [];

    if (relatedXREFS) {
        relatedXREFS.map(xref => {
            if (xref.level === statusLevel) {
                statusLevelXrefs.push(xref.joint)
            }
        })
    }

    return statusLevelXrefs;
}