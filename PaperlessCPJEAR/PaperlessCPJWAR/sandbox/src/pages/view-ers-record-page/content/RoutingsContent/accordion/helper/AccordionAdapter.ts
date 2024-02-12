import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {RoutingsSummary, SignatureOqe, SignatureWithOQESAndFiller} from "../../../../../../model";
import {AttachmentMetaData} from "../../../../../../model/internal/Miscellaneous";

export interface AccordionAdapterProps {
    routingsSummary: RoutingsSummary[],
    cpjSignatures: SignatureWithOQESAndFiller[]
}

export function AccordionAdapter(props: AccordionAdapterProps): AccordionRouting[] {

    const {routingsSummary, cpjSignatures} = props



    const routings: AccordionRouting[] = []

    routingsSummary.forEach((routing) => {
        cpjSignatures.forEach((cpjSignature) => {
            if(cpjSignature.signature.routingType == routing.routingType) {
                routings.push({
                    xrefId: routing.xrefId,
                    xrefSeq: routing.xrefSeq,
                    processType: routing.xrefSeq,
                    routingType: routing.routingType,
                    status: routing.status,
                    currentRouting: routing.currentRouting,
                    displayOrder: routing.displayOrder,
                    details: routing.details,
                    creationDate: routing.creationDate,
                    hull: routing.hull,
                    activated: routing.activated,
                    signatures: cpjSignatures.map(({signature, oqes}) => ({
                        id: signature.id,
                        badge: signature.badge,
                        comments: signature.comments,
                        dateTime: signature.dateTime,
                        signType: signature.signType,
                        username: signature.username,
                        changeNumber: signature.changeNumber,
                        modifiedTime: signature.modifiedTime,
                        adminSignType: signature.adminSignType,
                        pending: signature.pending,
                        correctiveSignerId: signature.correctiveSignerId,
                        correctiveSignerBadge: signature.correctiveSignerBadge,
                        kicked: signature.kicked,
                        subRoute: signature.subRoute,
                        oqes: oqes,
                        attachments: []
                    })),
                })
            }
        })
    })
    return routings
}