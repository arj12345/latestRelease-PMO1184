import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {RoutingsSummary, SignatureWithOQESAndFiller} from "../../../../../../model";
import {AttachmentMetaData} from "../../../../../../model/internal/Miscellaneous";


export interface AccordionAdapterProps {
    routingsSummary: RoutingsSummary[],
    cpjSignatures: SignatureWithOQESAndFiller[],
    attachments?: AttachmentMetaData[],
    nextJob?: string
}

export function AccordionAdapter(props: AccordionAdapterProps): AccordionRouting[] {

    const {routingsSummary = [], cpjSignatures = [], attachments = [], nextJob = ""} = props;

    const routings: AccordionRouting[] = [];

    routingsSummary.forEach((routing) => {
        if (cpjSignatures.some(sig => sig.signature.routingType === routing.routingType)) {
            cpjSignatures.forEach((cpjSignature) => {
                if (cpjSignature.signature.routingType == routing.routingType) {
                    routings.push({
                        xrefId: routing.xrefId,
                        xrefSeq: routing.xrefSeq,
                        nextJob: nextJob.trim(),
                        processType: routing.processType,
                        routingType: routing.routingType,
                        status: routing.status,
                        currentRouting: routing.currentRouting,
                        displayOrder: routing.displayOrder,
                        details: routing.details,
                        creationDate: routing.creationDate,
                        hull: routing.hull,
                        activated: routing.activated,
                        signatures: cpjSignatures.map(({signature, oqesCollection}) => ({
                                xrefId: signature.xrefId,
                                xrefSeq: signature.xrefSeq,
                                id: signature.id || 0,
                                badge: signature.badge,
                                username: signature.username,
                                routingType: signature.routingType,
                                comments: signature.comments || "",
                                additionalInfo: signature.additionalInfo || "",
                                dateTime: signature.dateTime || "",
                                signType: signature.signType,
                                changeNumber: signature.changeNumber || 0,
                                modifiedTime: signature.modifiedTime || "",
                                adminSignType: signature.adminSignType || "",
                                pending: signature.pending || undefined,
                                correctiveSignerId: signature.correctiveSignerId || undefined,
                                correctiveSignerBadge: signature.correctiveSignerBadge || undefined,
                                kicked: signature.kicked || "",
                                subRoute: signature.subRoute || undefined,
                                oqesCollection: oqesCollection,
                                attachments: attachments.filter((attachment) => {
                                    return oqesCollection.some((oqe) => oqe.collectionName === "ATTACHMENT_COLLECTION" &&
                                        +oqe.value === attachment.id.attachmentId && attachment.routingType === routing.routingType)
                                })
                            }
                        )).filter(signature => routing.routingType === signature.routingType).sort((a, b) => {
                            // Only sort by Date if not Structural
                            if (routing.processType !== 'Other') {
                                return new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()
                            }
                            return -1
                        }),
                    })
                }
            })
        } else {
            routings.push({
                xrefId: routing.xrefId,
                xrefSeq: routing.xrefSeq,
                nextJob: nextJob.trim(),
                processType: routing.processType,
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
    });

    // Filters out duplicate routings with the same routingType (all signatures are now in each routingType)
    return routings.filter((routing, i, s) =>
        i === s.findIndex((t) => (
            t.routingType === routing.routingType
        ))
    ).filter(routing => routing.activated === "Y")
}