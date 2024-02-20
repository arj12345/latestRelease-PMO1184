import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {RoutingsSummary, SignatureWithOQESAndFiller} from "../../../../../../model";
import {AttachmentMetaData} from "../../../../../../model/internal/Miscellaneous";


export interface AccordionAdapterProps {
    routingsSummary: RoutingsSummary[],
    cpjSignatures: SignatureWithOQESAndFiller[]
    attachments?: AttachmentMetaData[]
}

export function AccordionAdapter(props: AccordionAdapterProps): AccordionRouting[] {

    const {routingsSummary = [], cpjSignatures = [], attachments = []} = props

    const routings: AccordionRouting[] = []

    routingsSummary.forEach((routing) => {
        if (cpjSignatures.length) {
            cpjSignatures.forEach((cpjSignature) => {
                if (cpjSignature.signature.routingType == routing.routingType) {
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
                        signatures: cpjSignatures.map(({signature, oqesCollection}) => ({
                            id: signature.id,
                            badge: signature.badge,
                            routingType: signature.routingType,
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
                            oqesCollection: oqesCollection,
                            attachments: attachments.filter((attachment) => {
                                return oqesCollection.some((oqe) => oqe.collectionName === "ATTACHMENT_COLLECTION" &&
                                    +oqe.value === attachment.id.attachmentId && attachment.routingType === routing.routingType)
                            })
                        })).filter(signature => routing.routingType === signature.routingType),
                    })
                }
            })
        } else {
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
                signatures: [],
            })
        }
    })

    // Filters out duplicate routings with the same routingType (all signatures are now in each routingType)
    return routings.filter((routing, i, s) =>
        i === s.findIndex((t) => (
            t.routingType === routing.routingType
        ))
    ).filter(routing => routing.activated === "Y")
}