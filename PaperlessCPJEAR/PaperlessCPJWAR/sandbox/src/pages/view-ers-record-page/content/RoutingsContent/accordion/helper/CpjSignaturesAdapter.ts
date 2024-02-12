import {Routing, SignatureWithOQESAndFiller} from "../../../../../../model";

export function CpjSignaturesAdapter(desktopRouting: Routing): SignatureWithOQESAndFiller[] {
    if (desktopRouting) {
        return desktopRouting.signatures.map((signature) => ({
            signature: {
                id: 0,
                badge: signature.badge,
                comments: signature.additionalInfo,
                dateTime: signature.date,
                routingType: desktopRouting.operation,
                xrefSeq: "",
                signType: signature.sigStatus,
                username: "",
                xrefId: "",
                changeNumber: 0,
                modifiedTime: "",
                adminSignType: "",
                pending: "",
                correctiveSignerId: "",
                correctiveSignerBadge: "",
                kicked: "",
                subRoute: 0
            },
            oqes: [],
            oqesCollection: signature.oqeFieldData.map((oqe) => ({
                signatureId: 0,
                counter1: 0,
                counter2: 0,
                collectionName: desktopRouting.operation,
                displayName: oqe.labelName,
                name: oqe.labelName,
                value: oqe.value,
                oqeType: ""
            })),
            fillers: []
        }))
    }
    return []
}