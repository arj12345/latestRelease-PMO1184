import {ErsInfo, ReduxCache, SimpleResponse} from "..";

export interface RoutingSignature {
    id: number | null,
    badge: string,
    comments: string | null,
    dateTime: string | null,
    routingType: string,
    xrefSeq: string,
    signType: string,
    username: string,
    xrefId: string,
    changeNumber: number | null,
    modifiedTime: string | null,
    adminSignType: string | null,
    pending: string | null,
    correctiveSignerId: string | null,
    correctiveSignerBadge: string | null,
    kicked: string | null,
    subRoute: number | null
}

export interface SignatureOqeId {
    name: string,
    signatureId: number,
    _persistence_fetchGroup: string | null
}

export interface SignatureComment {
    id: number,
    comments: string
}

export interface SignatureOqe {
    id: SignatureOqeId,
    counter: number,
    value: string
}

export interface SignatureOQESId {
    signatureId: number
    counter1: number,
    counter2: number,
    xrefSeq: string,
    xrefId: string,
    attachmentId: number,
    _persistence_fetchGroup: string | null
}
export interface SignaturesOQES {
    id: SignatureOQESId,
    collectionName: string,
    displayName: string,
    name: string,
    value: string,
    oqeType: string | null
}

export interface FillerOqe {
    signatureId: number,
    counter: number,
    fillerMatSize: string,
    fillerMatType: string,
    fillerMic: string
}

export interface SignatureWithOQESAndFiller {
    signature: RoutingSignature,
    oqesCollection: SignaturesOQES[]
}

export function isSignatureWithOQESAndFiller(signature: any): signature is SignatureWithOQESAndFiller {
    return signature.signature && signature.oqesCollection;
}

export interface AdminUpdateRecord {
    id: string,
    signType: string,
    routingType: string,
    condition: string
}

export interface AttachmentID {
    xrefId: string,
    attachmentId: number
    attachment: Blob,
    attachmentBlob: string,
    attachmentType: string,
    badge: string,
    createdTime: string,
    securityType: string,
    username: string,
    xrefSeq: string,
    routingType: string,
    processType: string,
    attachmentTitle: string,
    attachmentComment: string,
    attachmentFilename: string,
    status: string,
    modifiedBadge: string,
    modifiedComment: string,
    modifiedTime: string
}

export interface Attachment {
    id: AttachmentID
}

export interface SignWithOQESRequestParams {
    processType: string,
    originalSignatureId: number | null,
    condition: string,
    jointNumber: string,
    hull: string,
    routingSignatureRecord: RoutingSignature,
    oqeCollections: SignaturesOQES[],
    attachmentOQEs: Attachment[],
    adminUpdatePrevsList: AdminUpdateRecord[],
    signDetails: string,
    foremanCode: string,
    leadTrade: string,
    workOrder: string,
    deptNumber: string,
    stopLightStatus: string,
    correctiveSign: boolean,
    exclusionInspection: boolean,
    lastModified: string
}

export interface SpecialConditions {
    info: ErsInfo,
    rtType: string,
    opto: boolean,
    note4016: boolean,
    note4042: boolean
}

export interface AdminUpdateReworkRequestParams {
    signaturesWithOqesAndFillers: SignWithOQESRequestParams[],
    comment: string,
    processCode: string,
    processDescription: string,
    deficiencyCode: string,
    deficiencyDescription: string,
    userDept: string,
    userId: string,
    userBadge: string,
    previousSeq: string,
    processType: string,
    openRecordForPrevs: string,
    lastModified: string,
    lastPrev: string
}

export interface SignatureWithOQESFillersAndProcessType {
    signature: RoutingSignature,
    oqesCollection: SignaturesOQES[],
    processType: string,
    routingNumber?: number,
    secondaryRoutingNumber?: number
}

export interface GetNextStateWithConditionCheckParams {
    listOfSignatures: SignatureWithOQESFillersAndProcessType[],
    stopLightStatus: string,
    jointType: string,
    leadTrade: string,
    specialCondition: string,
    exclusionInspection: boolean,
    action: string
}

export interface ValidateMultipleSignersResponse {
    condition: string,
    remainingSignCount: string,
    currentValidSignCount: string,
    badges: string[]
}

export interface PendingSignaturesState extends Omit<ReduxCache, 'data'> {
    data: RoutingSignature[] | null
}

export interface CPJSignaturesState extends Omit<ReduxCache, 'data'> {
    data: SignatureWithOQESAndFiller[] | null
}

export interface ReworkSignaturesState extends Omit<ReduxCache, 'data'> {
    data: SignatureWithOQESAndFiller[] | null
}

export interface CutChitSignaturesState extends Omit<ReduxCache, 'data'> {
    data: SignatureWithOQESAndFiller[] | null
}

export interface ExecuteSignState extends Omit<ReduxCache, 'data'> {
    data: any | null
}

export interface AdminUpdateReworkState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface GetNextStateWithConditionCheckState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface validateMultipleSignersState extends Omit<ReduxCache, 'data'> {
    data: ValidateMultipleSignersResponse | null
}