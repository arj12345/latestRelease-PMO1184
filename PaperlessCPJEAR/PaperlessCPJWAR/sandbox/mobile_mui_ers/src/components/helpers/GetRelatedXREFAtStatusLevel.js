import { POLY, LEAD, P2, EBDT_BASE } from "../../Constants"


export default function getRelatedXREFAndSeqAtStatusLevel(statusLevel, relatedXREFS) {
    let statusLevelXrefs = [];

    if (relatedXREFS) {
        relatedXREFS.map(xref => {
            const level = xref.secId.slice(-2)
            if (level === statusLevel) {
                statusLevelXrefs.push({
                    xref: xref.xref,
                    seq: xref.seq
                })
            }
        })
    }

    return statusLevelXrefs;
}