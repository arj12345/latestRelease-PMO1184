import { ReduxCache } from "..";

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


export interface RoutingSignatureOQESign {
    id?: number | null,
    badge: string,
    comments: string,
    dateTime?: string | null,
    routingType: string,
    xrefSeq: string,
    signType: string,
    username: string,
    xrefId: string,
    subRoute?: number |null
}

export interface SignatureOqe {
    name: string,
    signatureId: number,
    counter: number,
    value: string
}

export interface SignatureOQESID{
	signatureId: number
    counter1?: number
    counter2?: number
    xrefSeq:string
    xrefId: string
    attachmentId?: number
}

export interface SignaturesOQES {
    id: SignatureOQESID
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
    originalSignatureId?: number,
    condition: string,
    jointNumber: string,
    hull: string,
    routingSignatureRecord: RoutingSignatureOQESign,
    oqeCollections: SignaturesOQES[],
    adminUpdatePrevsList?: AdminUpdateRecord[],
    signDetails: string,
    foremanCode: string,
    leadTrade: string,
    workOrder: string,
    deptNumber: string,
    stopLightStatus?: string | null,
    correctiveSign: boolean,
    exclusionInspection?: boolean | null,
    lastModified: string
    attachmentOQEs: []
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

export interface ExecuteSignPayload {
    processType: string
    condition: string
    jointNumber: string
    hull: string
    routingSignatureRecord: RoutingSignatureRecord
    oqeCollections: OqeCollection[]
    attachmentOQEs: AttachmentOQE[]
    adminUpdatePrevsList: AdminUpdatePrevsList[]
    signDetails: string
    foremanCode: string
    leadTrade: string
    workOrder: string
    deptNumber: string
    stopLightStatus: string | null
    correctiveSign: boolean
    exclusionInspection: null | boolean
    lastModified: string
  }

  export interface AttachmentOQEId {
    xrefId: string
    attachmentId: number
  }
  export interface AttachmentOQE {
        id: AttachmentOQEId
        xrefSeq: string
        routingType: string
        processType: string
        attachmentTitle: string
        attachmentFilename: string
        attachment: null,
        attachmentBlob: string
        attachmentType: string
        badge: string
        createdTime: string
        securityType: string
        attachmentComment:string
        username: string
        status: string
        modifiedBadge: string
        modifiedComment: string
        modifiedTime: string | null
    };


  
  export interface RoutingSignatureRecord {
    xrefId: string
    xrefSeq: string
    signType: string
    username: string
    badge: string
    routingType: string
    subRoute: any
    comments: string
    dateTime: any
    id: any
  }
  
  export interface OqeCollection {
    id: Id
    collectionName: string
    displayName: string
    name: string
    value: string
    oqeType: string
    listItems?: string
    additionalReqs?: string
  }
  
  export interface Id {
    signatureId: number
    counter1: number
    xrefSeq: string
    xrefId: string
  }
  
  export interface AdminUpdatePrevsList {
    id: number
    signType: string
    routingType: string
    condition: string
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

export interface ExecuteSignState extends Omit<ReduxCache, 'data'> {
    data: ExecuteSignPayload | null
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