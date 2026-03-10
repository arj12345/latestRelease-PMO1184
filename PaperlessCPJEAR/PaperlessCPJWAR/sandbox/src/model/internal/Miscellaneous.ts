import { ReduxCache } from "../../redux/common";
import {RoutingSignature, SignatureWithOQESAndFiller, SignWithOQESRequestParams} from "./Signatures";
import {RoutingsSummary, RoutingTypeOqe} from "./Routings";
import { SimpleResponse } from "./SimpleResponse";

export interface ERSOverallData {
    xrefId: string,
    currentRouting: string | null,
    hull: string,
    jointNo: string,
    lastModified: string | null,
    lastModifiedUser: string,
    processType: string,
    status: string,
    currentXrefSeq: string
}


export interface AttachmentMetaData {
    id: {
        xrefId: string,
        attachmentId: number
    },
    attachmentComment: string
    attachmentTitle: string
    attachmentType?: string
    badge: string
    createdTime: string
    modifiedBadge?: string
    modifiedComment?: string
    modifiedTime?: string
    processType: string,
    routingType?: string
    securityType?: string
    status: string
    username?: string
    xrefSeq: string
}

export interface AttachmentParams {
    id: {
        xrefId: string,
        attachmentId: number
    },
    attachment: string,
    attachmentComment: string,
    attachmentFilename: string,
    attachmentTitle: string,
    attachmentType: string | null,
    badge: string,
    createdTime: string | null,
    modifiedBadge: string | null,
    modifiedComment: string | null,
    modifiedTime: string | null,
    processType: string,
    routingType: string | null,
    securityType: string | null,
    status: string,
    username: string,
    xrefSeq: string,
}

export interface GetAttachmentBlobsParams {
    xrefId: string,
    attachmentIds: number[]
}

export interface AttachmentBlobAndInfo {
    xrefSeq: string,
    attachmentId: string,
    attachment: string
}

export interface AttachmentBlobs {
    xrefId: string,
    blobAndInfoList: AttachmentBlobAndInfo[]
}

export interface DeleteOrDeactivateAttachmentParams {
    xrefId: string,
    attachmentId: number,
    modifiedBadge: string,
    modifiedComment: string,
    processType: string
}

export interface ERSOverallSeqData {
    xrefId: string,
    xrefSeq: string,
    createdTime: string,
    currentRouting: string,
    deficiencyCode: string,
    deficiencyDescription: string,
    eventType: string,
    hull: string,
    issuedTime: string,
    jointNo: string,
    lastModifiedUser: string,
    modifiedTime: string,
    otherDescription: string,
    processCode: string,
    processDescription: string,
    processType: string,
    status: string
}

export interface UpdateAdminAuditorialParams {
    signaturesWithOqesAndFillers: SignWithOQESRequestParams[],
    comment: string,
    processCode: string,
    processDescription: string,
    deficiencyCode: string,
    deficiencyDescription: string,
    userDept: string,
    userId: string,
    userBadge: string,
    lastModified: string,
    exclusionInspection: boolean,
    currentRouting: string
}

export interface ERSUpToDateParams {
    xref: string,
    lastModified: string
}

export interface Layer {
    washer: string,
    T1: string,
    T1Number: number,
    T2: string,
    T2Number: number,
    T3: string,
    T3Number: number,
    kind: string,
    type: string
}

export interface Totals {
    T1Display: string,
    T2Display: string,
    T3Display: string,
    T1Float: number,
    T2Float: number,
    T3Float: number
}

export interface PolySummaryThicknessData {
    layers: Layer[],
    overallTotal: Totals,
    HDPETotal: Totals,
    PPCTotal: Totals,
    beadsTotal: Totals
}

export interface StopLightStatus {
    Sequence: string,
    GreenYellowRedStatus: string
}

export function isComment(datum: any): datum is Comment {
    return datum.xrefId && datum.comments
}

export interface Comment {
    xrefId: string,
    xrefSeq: string,
    badge: string,
    dateTime: string,
    comments: string,
    department: string,
    username: string,
    processCode: string,
    deficiencyCode: string,
    processDescription: string,
    deficiencyDescription: string,
    commentType: string
}

export interface CommentParam {
    xrefId: string,
    xrefSeq: string,
    createdTime: Date
    badge: string,
    dateTime: string,
    comments: string,
    department: string,
    username: string,
    processCode: string,
    deficiencyCode: string,
    processDescription: string,
    deficiencyDescription: string,
    commentType: string
}

export interface GatherAllData {
    comments: Comment[],
    overallData: ERSOverallData[],
    routingsSummary: RoutingsSummary[],
    signatures: RoutingSignature[]
}

export interface KafkaMessageRequest {
    id: string,
    badge: string,
    xref: string,
    sequence: string,
    event_category: string,
    event_code: string,
    event_details: string,
    foreman_code: string,
    department: string,
    supervisor_badge: string,
    lead_trade: string,
    ship: string,
    work_order: string,
    item_designator_type: string,
    item_designator: string,
    creator: string,
    created: string
}

export interface GetKafkaCodeRequest {
    action: string,
    signType: string,
    signDetails: string,
    processType: string
}

export interface InitializeJointRequestParams {
    overallData: ERSOverallData,
    lastModifiedString: string,
    rtType: string,
    info: string
}

export interface CutChitRequestParams {
    signaturesWithOqesAndFillers: SignatureWithOQESAndFiller[];
    xrefSeq: string,
    xrefId: string,
    cutChitRouting: string,
    comment: string,
    processCode: string,
    processDescription: string,
    deficiencyCode: string,
    deficiencyDescription: string,
    ccNumber: string,
    ccReason: string,
    ccDate: string,
    ccRemarks: string,
    userDept: string,
    userId: string,
    userBadge: string,
    processType: string,
    lastModified: string,
    lastPrev: string,
    rtType: string,
    info: string
}

export interface RequiredValidations {
    id: {
        action: string
        signType: string
        signDetails: string
        processType: string
    }
    rolesAllowed: string
    validationChecks: string
}


export interface Override {
    id: {
        counter: number
        xrefId: string
        xrefSeq: string
        processType: string
        routingType: string
        validationType: string
        badge: string
    }
    active: string
    disabledBadge: string | null
    disabledTime: string | null
    disabledUsername: string | null
    enabledBadge: string
    enabledTime: string | null
    enabledUsername: string
    overrideComment: string
}

export interface SignatureWithOQESAndFiller2 {
    signature: RoutingSignature2,
    oqesCollection: SignaturesOQES2[]
}

export interface RoutingSignature2 {
    id: number,
    badge: string,
    comments: string | null,
    additionalInfo?: string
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

export interface SignaturesOQES2 {
    id: SignatureOQESId2,
    collectionName: string,
    displayName: string,
    name: string,
    value: string,
    oqeType: string | null
}

export interface SignatureOQESId2 {
    signatureId: number
    counter1: number,
    counter2?: number,
    xrefSeq: string,
    xrefId: string,
    attachmentId?: number,
    _persistence_fetchGroup?: string | null
}

export interface KickAttachmentState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface DeleteAttachmentState extends Omit<ReduxCache, 'data'>{
    data: string | null
}

export interface InsertAttachmentState extends Omit<ReduxCache, 'data'> {
    data: null
}

export interface AttachmentBlobsState extends Omit<ReduxCache, 'data'> {
    data: AttachmentBlobs | null
}

export interface AttachmentsState extends Omit<ReduxCache, 'data'> {
    data: AttachmentMetaData[] | null
}
export interface DisableOverride {
    xrefId: string
    xrefSeq: string
    badge: string
    processType: string
    routingType: string
    validationType: string
    disabledBadge: string
    disabledUsername: string
}

export interface OverridesState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<Override[]> | null
}

export interface PostOverrideState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<null> | null
}

export interface PostDisableOverrideState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<null> | null
}

export interface RequiredValidationsState extends Omit<ReduxCache, 'data'> {
    data: RequiredValidations | null
}

export interface ERSOverallDataState extends Omit<ReduxCache, 'data'> {
    data: ERSOverallData[] | null
}

export interface ERSOverallSeqDataState extends Omit<ReduxCache, 'data'> {
    data: ERSOverallSeqData[] | null
}

export interface UpdateAdminAuditorialState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface DeletePPPLSRecordsState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface IsERSUpToDateState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface GetSummaryThicknessDataState extends Omit<ReduxCache, 'data'> {
    data: PolySummaryThicknessData | null
}

export interface GetAllThicknessSummarysDataState extends Omit<ReduxCache, 'data'> {
    data: PolySummaryThicknessData[] | null
}

export interface GetStopLightStatusState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface GetStopLightStatusesState extends Omit<ReduxCache, 'data'> {
    data: StopLightStatus[] | string | null
}

export interface GetNumberOfLeadLayersState extends Omit<ReduxCache, 'data'> {
    data: number | null
}

export interface GetPolyFirstLayerTypeState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface GetLeadThicknessState extends Omit<ReduxCache, 'data'> {
    data: number | null
}

export interface GatherAllDataState extends Omit<ReduxCache, 'data'> {
    data: GatherAllData | null
}

export interface GetCurrentLayerState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface PostKafkaEventState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface GetKafkaCodeForEventState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface AddCommentToErsCpjState extends Omit<ReduxCache, 'data'> {
    data: null
}

export interface InitializeJointState extends Omit<ReduxCache, 'data'> {
    data: ERSOverallData | null
}

export interface InitializeState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface CutChitState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface CheckWelderCountState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface GetOqeForFinalLayerState extends Omit<ReduxCache, 'data'> {
    data: string | null
}

export interface GetOqeForProcessTypeState extends Omit<ReduxCache, 'data'> {
    data: RoutingTypeOqe[]
}

//PMO-798-FLEXHOSE
// export interface GetXREFsSignDataState extends Omit<ReduxCache, 'data'> {
//     data: string | null
// }
export interface GetXREFsSignDataState extends Omit<ReduxCache, 'data'> {
    // data: SignatureWithOQESAndFiller[] | null
    data: string |null
}

export interface BiMetallicState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<boolean> | null
}

// export interface GetXREFsSignDataState extends Omit<ReduxCache, 'data'> {
//     data: SignatureWithOQESAndFillerState[] | null
// }

// export interface SignatureWithOQESAndFillerState {
//     success: string,
//     message: string,
//     data: SignatureWithOQESAndFiller2[]
// }