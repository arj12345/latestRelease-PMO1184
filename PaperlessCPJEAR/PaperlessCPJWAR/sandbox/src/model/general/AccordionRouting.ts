import {SignaturesOQES} from "..";
import {AttachmentMetaData} from "../internal/Miscellaneous";


export interface AccordionRouting {
    xrefId: string,
    xrefSeq: string,
    nextJob: string
    processType: string,
    routingType:string,
    status: string,
    currentRouting: string,
    displayOrder: number,
    details?: string,
    creationDate: string,
    hull: string,
    activated: string
    signatures: AccordionRoutingSignature[]
}

export interface AccordionRoutingSignature {
    xrefId: string,
    xrefSeq: string,
    id: number,
    badge: string,
    username: string,
    routingType: string,
    comments?: string,
    additionalInfo?: string,
    dateTime: string,
    signType: string,
    changeNumber: number,
    modifiedTime: string,
    adminSignType: string,
    pending?: string,
    correctiveSignerId?: string,
    correctiveSignerBadge?: string,
    kicked?: string,
    subRoute?: number
    attachments?: AttachmentMetaData[],
    oqesCollection: SignaturesOQES[]
}