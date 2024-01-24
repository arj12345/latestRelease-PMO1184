import { ReduxCache, SimpleResponse } from "..";

export interface RoutingSignature {
    id: number,
    badge: string,
    comments: string,
    dateTime: string,
    routingType: string,
    xrefSeq: string,
    signType: string,
    username: string,
    xrefId: string,
    changeNumber: number,
    modifiedTime: string,
    adminSignType: string,
    pending: string,
    correctiveSignerId: string,
    correctiveSignerBadge: string,
    kicked: string,
    subRoute: number
}

export interface SignatureOqe {
    name: string,
    signatureId: number,
    counter: number,
    value: string
}

export interface SignaturesOQES {
    signatureId: number,
    counter1: number,
    counter2: number,
    collectionName: string,
    displayName: string,
    name: string,
    value: string,
    oqeType: string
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
    oqes: SignatureOqe[],
    oqesCollection: SignaturesOQES[],
    fillers: FillerOqe[]
}

export interface AdminUpdateRecord {
    id: string,
    signType: string,
    routingType: string,
    condition: string
}

export interface SignWithOQESRequestParams {
    processType: string,
    originalSignatureId: number,
    condition: string,
    jointNumber: string,
    hull: string,
    routingSignatureRecord: RoutingSignature,
    routingOqeList: SignatureOqe[],
    oqeCollections: SignaturesOQES[],
    fillerOqeList: FillerOqe[],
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

export interface AdminUpdateReworkRequestParams {
    signaturesWithOqesAndFillers: SignatureWithOQESAndFiller[],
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
    routingNumber: number,
    secondaryRoutingNumber: number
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
    data: SimpleResponse<RoutingSignature[]> | null
}

export interface CPJSignaturesState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<SignatureWithOQESAndFiller[]> | null
}

export interface ReworkSignaturesState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<SignatureWithOQESAndFiller[]> | null
}

export interface ExecuteSignState extends Omit<ReduxCache, 'data'> {
    data: any | null
}

export interface AdminUpdateReworkState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<string> | null
}

export interface GetNextStateWithConditionCheckState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<string> | null
}

export interface validateMultipleSignersState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<ValidateMultipleSignersResponse> | null
}