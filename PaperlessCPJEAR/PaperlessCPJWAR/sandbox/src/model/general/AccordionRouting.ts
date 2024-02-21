import {SignaturesOQES} from "..";
import {AttachmentMetaData} from "../internal/Miscellaneous";


type RoutingType = "K" | "O" | "Z" | "S"

export interface AccordionRouting {
    xrefId: string,
    xrefSeq: string,
    processType: string,
    routingType: RoutingType,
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
    routingType: RoutingType,
    comments?: string,
    dateTime: string,
    signType: "K" | "A" | "Z" | "S",
    username: string,
    changeNumber: number,
    modifiedTime: string,
    adminSignType?: "Rework" | "Editorial" | "CutChit",
    pending?: string,
    correctiveSignerId?: string,
    correctiveSignerBadge?: string,
    kicked?: string,
    subRoute?: number
    attachments?: AttachmentMetaData[],
    oqesCollection: SignaturesOQES[]
}