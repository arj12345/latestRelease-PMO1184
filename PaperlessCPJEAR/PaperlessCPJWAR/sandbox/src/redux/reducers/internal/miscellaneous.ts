import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "..";
import {
    AddCommentToErsCpjState,
    CheckWelderCountState,
    CutChitState,
    DeletePPPLSRecordsState,
    ERSOverallDataState,
    ERSOverallSeqDataState,
    GatherAllDataState,
    GetAllThicknessSummarysDataState,
    GetCurrentLayerState,
    GetKafkaCodeForEventState,
    GetLeadThicknessState,
    GetNumberOfLeadLayersState,
    GetOqeForFinalLayerState,
    GetPolyFirstLayerTypeState,
    GetStopLightStatusState,
    GetStopLightStatusesState,
    GetSummaryThicknessDataState,
    InitializeJointState,
    InitializeState,
    IsERSUpToDateState,
    OverridesState,
    PostOverrideState,
    PostDisableOverrideState,
    PostKafkaEventState,
    RequiredValidationsState,
    UpdateAdminAuditorialState,
    AttachmentsState,
    InsertAttachmentState,
    AttachmentBlobsState,
    KickAttachmentState,
    DeleteAttachmentState,
    GetOqeForProcessTypeState,
    GetXREFsSignDataState, BiMetallicState
} from "../../../model/internal/Miscellaneous";
import {
    ADD_COMMENT_TO_ERS_CPJ_ACTION_TYPES,
    GET_ALL_ERS_DATA_FOR_PROCESS_ACTION_TYPES,
    GET_CURRENT_LAYER_ACTION_TYPES,
    DISABLE_OVERRIDE_TYPES,
    INSERT_OVERRIDE_TYPES,
    GET_ERS_OVERALL_DATA_ACTION_TYPES,
    GET_ERS_OVERALL_SEQ_DATA_ACTION_TYPES,
    GET_KAFKA_CODE_FOR_EVENT_ACTION_TYPES,
    GET_LEAD_THICKNESS_ACTION_TYPES,
    GET_NUMBER_OF_LEAD_LAYERS_ACTION_TYPES,
    GET_OQE_FOR_FINAL_LAYER_ACTION_TYPES,
    GET_POLY_FIRST_LAYER_TYPE_ACTION_TYPES,
    GET_STOP_LIGHT_STATUSES_ACTION_TYPES,
    GET_STOP_LIGHT_STATUS_ACTION_TYPES,
    GET_THICKNESS_SUMMARYS_ACTION_TYPES,
    GET_THICKNESS_SUMMARY_ACTION_TYPES,
    GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN_ACTION_TYPES,
    INITIATE_CPJ_JOINT_ACTION_TYPES,
    INITIATE_CPJ_PROPERTIES_ACTION_TYPES,
    IS_ERS_UP_TO_DATE_ACTION_TYPES,
    POST_CPJ_CUT_CHIT_ACTION_TYPES,
    POST_KAFKA_EVENT_ACTION_TYPES,
    UPDATE_ADMIN_AUDITORIAL_ACTION_TYPES,
    GET_REQUIRED_VALIDATIONS_TYPES,
    GET_OVERRIDES_TYPES,
    GET_ATTACHMENTS_ACTION_TYPES,
    INSERT_ATTACHMENT_ACTION_TYPES,
    GET_ATTACHMENT_BLOBS_ACTION_TYPES,
    KICK_ATTACHMENT_ACTION_TYPES,
    DELETE_ATTACHMENT_ACTION_TYPES,
    GET_OQE_FOR_PROCESS_TYPE_ACTION_TYPES,
    GET_XREFS_SIGN_DATA_ACTION_TYPES, BI_METALLIC_VALIDATION_TYPES
} from "../../actions";
import { NET_STATUS } from "../../common";

interface InsertAttachmentByXrefAndProcessTypeState {
    [key: string]: InsertAttachmentState
}

interface AttachmentBlobsByXrefState {
    [key: string]: AttachmentBlobsState
}

interface KickAttachmentByAttachmentIdState {
    [key: string]: KickAttachmentState
}

interface DeleteAttachmentByAttachmentIdState {
    [key: string]: DeleteAttachmentState
}

interface AttachmentsByXrefAndProcessTypeState{
    [key: string]: AttachmentsState
}

interface OverridesByXrefState{
    [key: string]: OverridesState
}
interface InsertOverrideState{
    [key: string]: PostOverrideState
}
interface DisableOverrideState{
    [key: string]: PostDisableOverrideState
}

interface RequiredValidationsByProcessTypeState {
    [key:string]: RequiredValidationsState
}

interface ERSOverallDataByXrefState {
    [key: string]: ERSOverallDataState
}

interface ERSOverallSeqDataByXrefState {
    [key: string]: ERSOverallSeqDataState
}

interface UpdateAdminAuditorialByUserState {
    [key: string]: UpdateAdminAuditorialState
}

interface DeletePPPLSRecordsByXrefSeqPTState {
    [key: string]: DeletePPPLSRecordsState
}

interface IsERSUpToDateByXrefState {
    [key: string]: IsERSUpToDateState
}

interface GetSummaryThicknessDataByXrefSeqState {
    [key: string]: GetSummaryThicknessDataState
}

interface GetThicknessSummarysDataByXrefSeqState {
    [key: string]: GetAllThicknessSummarysDataState
}

interface GetStopLightStatusByXrefSeqState {
    [key: string]: GetStopLightStatusState
}

interface GetStopLightStatusesByXrefState {
    [key: string]: GetStopLightStatusesState
}

interface GetNumberOfLeadLayersByXrefSeqState {
    [key: string]: GetNumberOfLeadLayersState
}

interface GetPolyFirstLayerTypeByXrefSeqState {
    [key: string]: GetPolyFirstLayerTypeState
}

interface GetLeadThicknessByXrefSeqPTState {
    [key: string]: GetLeadThicknessState
}

interface GatherAllDataByXrefSeqPTState {
    [key: string]: GatherAllDataState
}

interface GetCurrentLayerByXrefSeqPTCurrentRTState {
    [key: string]: GetCurrentLayerState
}

interface PostKafkaEventStateByXrefSeqState {
    [key: string]: PostKafkaEventState
}

interface GetKafkaCodeForEventByActionPTState {
    [key: string]: GetKafkaCodeForEventState
}

interface AddCommentToErsCpjByXrefSeqState {
    [key: string]: AddCommentToErsCpjState
}

interface InitializeJointByXrefSeqState {
    [key: string]: InitializeJointState
}

interface CutChitByXrefSeqState {
    [key: string]: CutChitState
}

interface WelderCountByXrefSeqWeldCountLayerState {
    [key: string]: CheckWelderCountState
}

interface GetOqeForFinalLayerByXrefSeqLayerState {
    [key: string]: GetOqeForFinalLayerState
}

interface GetOqeForProcessTypeByProcessTypeState {
    [key: string]: GetOqeForProcessTypeState
}

//PMO-798 - FLEXHOSE TODO update return state
interface GetXREFsSignDataByProcessTypeHullState {
    [key: string]: GetXREFsSignDataState
}

interface BiMetallicValidationState {
    [key: string]: BiMetallicState
}


interface IDefaultState {
    attachments: AttachmentsByXrefAndProcessTypeState,
    attachmentBlobs: AttachmentBlobsByXrefState,
    insertAttachmentRequests: InsertAttachmentByXrefAndProcessTypeState,
    kickAttachmentRequests: KickAttachmentByAttachmentIdState,
    deleteAttachmentRequests: DeleteAttachmentByAttachmentIdState,
    ersOverallData: ERSOverallDataByXrefState
    ersOverallSeqData: ERSOverallSeqDataByXrefState,
    updateAdminAuditorial: UpdateAdminAuditorialByUserState,
    deletePPPLSRecords: DeletePPPLSRecordsByXrefSeqPTState,
    isERSUpToDate: IsERSUpToDateByXrefState,
    summaryThicknessData: GetSummaryThicknessDataByXrefSeqState,
    thicknessSummarysData: GetThicknessSummarysDataByXrefSeqState,
    stopLightStatus: GetStopLightStatusByXrefSeqState,
    stopLightStatuses: GetStopLightStatusesByXrefState,
    numberOfLeadLayers: GetNumberOfLeadLayersByXrefSeqState
    polyFirstLayerType: GetPolyFirstLayerTypeByXrefSeqState,
    leadThickness: GetLeadThicknessByXrefSeqPTState,
    processData: GatherAllDataByXrefSeqPTState,
    currentLayer: GetCurrentLayerByXrefSeqPTCurrentRTState,
    postKafkaEventRequest: PostKafkaEventStateByXrefSeqState,
    kafkaCodeForEvent: GetKafkaCodeForEventByActionPTState,
    addCommentToErsCpj: AddCommentToErsCpjByXrefSeqState,
    initializeJointRequests: InitializeJointByXrefSeqState
    initializePropertiesRequest: InitializeState | null,
    cutChitRequests: CutChitByXrefSeqState,
    checkWelderCountRequests: WelderCountByXrefSeqWeldCountLayerState,
    finalLayerOqeRequests: GetOqeForFinalLayerByXrefSeqLayerState,
    requiredValidations: RequiredValidationsByProcessTypeState,
    overrides: OverridesByXrefState,
    insertOverrides: InsertOverrideState,
    disableOverrides: DisableOverrideState,
    getOqeForProcessTypeRequests: GetOqeForProcessTypeByProcessTypeState,
    getXREFsSignDataRequests: GetXREFsSignDataByProcessTypeHullState,  //PMO-798 - FLEXHOSE
    biMetallicValidationRequests: BiMetallicValidationState //PMO1184-Drop 3
}

const defaultState: IDefaultState = {
    attachments: {},
    attachmentBlobs: {},
    insertAttachmentRequests: {},
    kickAttachmentRequests: {},
    deleteAttachmentRequests: {},
    ersOverallData: {},
    ersOverallSeqData: {},
    updateAdminAuditorial: {},
    deletePPPLSRecords: {},
    isERSUpToDate: {},
    summaryThicknessData: {},
    thicknessSummarysData: {},
    stopLightStatus: {},
    stopLightStatuses: {},
    numberOfLeadLayers: {},
    polyFirstLayerType: {},
    leadThickness: {},
    processData: {},
    currentLayer: {},
    postKafkaEventRequest: {},
    kafkaCodeForEvent: {},
    addCommentToErsCpj: {},
    initializeJointRequests: {},
    initializePropertiesRequest: null,
    cutChitRequests: {},
    checkWelderCountRequests: {},
    finalLayerOqeRequests: {},
    requiredValidations:{},
    overrides:{},
    insertOverrides: {},
    disableOverrides: {},
    getOqeForProcessTypeRequests: {},
    getXREFsSignDataRequests: {},
    biMetallicValidationRequests: {}
};

export default function miscellaneousReducer(state: IDefaultState = defaultState, action: any) {
    const xrefSeqKey = `${action?.xref}_${action?.seq}`;
    const xrefProcessTypeKey = `${action?.xref}_${action?.processType}`;
    const xrefSeqPTKey = `${action?.xref}_${action?.seq}_${action?.processType}`;
    const xrefSeqPTCurrentRTKey = `${action?.xref}_${action?.seq}_${action?.processType}_${action?.currentRouting}`;
    const actionPTKey = `${action?.action}_${action?.processType}`;
    const xrefSeqWCLayerKey = `${action?.xref}_${action?.seq}_${action?.welderCount}_${action?.currentLayer}`;
    const xrefSeqLayerKey = `${action?.xref}_${action?.seq}_${action?.currentLayer}`;
    const processTypeRouting = `${action?.processType}_${action?.routing}`;
    const processTypeHull = `${action?.processType}_${action?.hull}`;
    const biMetallicPreHeatKey = `${action?.techSheet}_${action?.thickestDim}_${action?.preHeat}_${action?.jiMaterial}_${action?.jointType}`;

    switch(action.type) {
        case GET_ATTACHMENTS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, attachments: {...state.attachments, [xrefProcessTypeKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ATTACHMENTS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, attachments: {...state.attachments, [xrefProcessTypeKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ATTACHMENTS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, attachments: {...state.attachments, [xrefProcessTypeKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ATTACHMENT_BLOBS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, attachmentBlobs: {...state.attachmentBlobs, [action.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ATTACHMENT_BLOBS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, attachmentBlobs: {...state.attachmentBlobs, [action.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ATTACHMENT_BLOBS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, attachmentBlobs: {...state.attachmentBlobs, [action.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case INSERT_ATTACHMENT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, insertAttachmentRequests: {...state.insertAttachmentRequests, [xrefProcessTypeKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case INSERT_ATTACHMENT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, insertAttachmentRequests: {...state.insertAttachmentRequests, [xrefProcessTypeKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case INSERT_ATTACHMENT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, insertAttachmentRequests: {...state.insertAttachmentRequests, [xrefProcessTypeKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case KICK_ATTACHMENT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, insertAttachmentRequests: {...state.kickAttachmentRequests, [action.attachmentId]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case KICK_ATTACHMENT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, insertAttachmentRequests: {...state.kickAttachmentRequests, [action.attachmentId]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case KICK_ATTACHMENT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, insertAttachmentRequests: {...state.kickAttachmentRequests, [action.attachmentId]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case DELETE_ATTACHMENT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, deleteAttachmentRequests: {...state.deleteAttachmentRequests, [action.attachmentId]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case DELETE_ATTACHMENT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, deleteAttachmentRequests: {...state.deleteAttachmentRequests, [action.attachmentId]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case DELETE_ATTACHMENT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, deleteAttachmentRequests: {...state.deleteAttachmentRequests, [action.attachmentId]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ERS_OVERALL_DATA_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersOverallData: {...state.ersOverallData, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_OVERALL_DATA_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, ersOverallData: {...state.ersOverallData, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_OVERALL_DATA_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersOverallData: {...state.ersOverallData, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ERS_OVERALL_SEQ_DATA_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersOverallSeqData: {...state.ersOverallSeqData, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_OVERALL_SEQ_DATA_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, ersOverallSeqData: {...state.ersOverallSeqData, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_OVERALL_SEQ_DATA_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersOverallSeqData: {...state.ersOverallSeqData, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case UPDATE_ADMIN_AUDITORIAL_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, updateAdminAuditorial: {...state.updateAdminAuditorial, [action?.userId]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case UPDATE_ADMIN_AUDITORIAL_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, updateAdminAuditorial: {...state.updateAdminAuditorial, [action?.userId]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case UPDATE_ADMIN_AUDITORIAL_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, updateAdminAuditorial: {...state.updateAdminAuditorial, [action?.userId]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case IS_ERS_UP_TO_DATE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, isERSUpToDate: {...state.isERSUpToDate, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case IS_ERS_UP_TO_DATE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, isERSUpToDate: {...state.isERSUpToDate, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case IS_ERS_UP_TO_DATE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, isERSUpToDate: {...state.isERSUpToDate, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_THICKNESS_SUMMARY_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, summaryThicknessData: {...state.summaryThicknessData, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_THICKNESS_SUMMARY_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:  
            return {...state, summaryThicknessData: {...state.summaryThicknessData, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_THICKNESS_SUMMARY_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:    
            return {...state, summaryThicknessData: {...state.summaryThicknessData, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};
        
        case GET_THICKNESS_SUMMARYS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, thicknessSummarysData: {...state.thicknessSummarysData, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_THICKNESS_SUMMARYS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:  
            return {...state, thicknessSummarysData: {...state.thicknessSummarysData, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_THICKNESS_SUMMARYS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:    
            return {...state, thicknessSummarysData: {...state.thicknessSummarysData, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_STOP_LIGHT_STATUS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, stopLightStatus: {...state.stopLightStatus, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_STOP_LIGHT_STATUS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:  
            return {...state, stopLightStatus: {...state.stopLightStatus, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_STOP_LIGHT_STATUS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, stopLightStatus: {...state.stopLightStatus, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_STOP_LIGHT_STATUSES_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, stopLightStatuses: {...state.stopLightStatuses, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_STOP_LIGHT_STATUSES_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:  
            return {...state, stopLightStatuses: {...state.stopLightStatuses, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_STOP_LIGHT_STATUSES_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, stopLightStatuses: {...state.stopLightStatuses, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_NUMBER_OF_LEAD_LAYERS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, numberOfLeadLayers: {...state.numberOfLeadLayers, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_NUMBER_OF_LEAD_LAYERS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, numberOfLeadLayers: {...state.numberOfLeadLayers, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_NUMBER_OF_LEAD_LAYERS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, numberOfLeadLayers: {...state.numberOfLeadLayers, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_POLY_FIRST_LAYER_TYPE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, polyFirstLayerType: {...state.polyFirstLayerType, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_POLY_FIRST_LAYER_TYPE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, polyFirstLayerType: {...state.polyFirstLayerType, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_POLY_FIRST_LAYER_TYPE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, polyFirstLayerType: {...state.polyFirstLayerType, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_LEAD_THICKNESS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, leadThickness: {...state.leadThickness, [xrefSeqPTKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_LEAD_THICKNESS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, leadThickness: {...state.leadThickness, [xrefSeqPTKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_LEAD_THICKNESS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, leadThickness: {...state.leadThickness, [xrefSeqPTKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ALL_ERS_DATA_FOR_PROCESS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, processData: {...state.processData, [xrefSeqPTKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ALL_ERS_DATA_FOR_PROCESS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, processData: {...state.processData, [xrefSeqPTKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ALL_ERS_DATA_FOR_PROCESS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, processData: {...state.processData, [xrefSeqPTKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_CURRENT_LAYER_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, currentLayer: {...state.currentLayer, [xrefSeqPTCurrentRTKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_CURRENT_LAYER_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, currentLayer: {...state.currentLayer, [xrefSeqPTCurrentRTKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_CURRENT_LAYER_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, currentLayer: {...state.currentLayer, [xrefSeqPTCurrentRTKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case POST_KAFKA_EVENT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, postKafkaEventRequest: {...state.postKafkaEventRequest, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_KAFKA_EVENT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:  
            return {...state, postKafkaEventRequest: {...state.postKafkaEventRequest, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_KAFKA_EVENT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, postKafkaEventRequest: {...state.postKafkaEventRequest, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_KAFKA_CODE_FOR_EVENT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, kafkaCodeForEvent: {...state.kafkaCodeForEvent, [actionPTKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_KAFKA_CODE_FOR_EVENT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, kafkaCodeForEvent: {...state.kafkaCodeForEvent, [actionPTKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_KAFKA_CODE_FOR_EVENT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:   
            return {...state, kafkaCodeForEvent: {...state.kafkaCodeForEvent, [actionPTKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case ADD_COMMENT_TO_ERS_CPJ_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, addCommentToErsCpj: {...state.addCommentToErsCpj, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case ADD_COMMENT_TO_ERS_CPJ_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, addCommentToErsCpj: {...state.addCommentToErsCpj, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case ADD_COMMENT_TO_ERS_CPJ_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, addCommentToErsCpj: {...state.addCommentToErsCpj, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case INITIATE_CPJ_JOINT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, initializeJointRequests: {...state.initializeJointRequests, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case INITIATE_CPJ_JOINT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, initializeJointRequests: {...state.initializeJointRequests, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case INITIATE_CPJ_JOINT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:   
            return {...state, initializeJointRequests: {...state.initializeJointRequests, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case INITIATE_CPJ_PROPERTIES_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, initializePropertiesRequest: {...DEFAULT_REQUEST_PROPS(action)}};
        case INITIATE_CPJ_PROPERTIES_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, initializePropertiesRequest: {...DEFAULT_SUCCESS_PROPS(action)}};
        case INITIATE_CPJ_PROPERTIES_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:   
            return {...state, initializePropertiesRequest: {...DEFAULT_FAILURE_PROPS(action)}};
            
        case POST_CPJ_CUT_CHIT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, cutChitRequests: {...state.cutChitRequests, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_CPJ_CUT_CHIT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:   
            return {...state, cutChitRequests: {...state.cutChitRequests, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_CPJ_CUT_CHIT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:   
            return {...state, cutChitRequests: {...state.cutChitRequests, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, checkWelderCountRequests: {...state.checkWelderCountRequests, [xrefSeqWCLayerKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, checkWelderCountRequests: {...state.checkWelderCountRequests, [xrefSeqWCLayerKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, checkWelderCountRequests: {...state.checkWelderCountRequests, [xrefSeqWCLayerKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_OQE_FOR_FINAL_LAYER_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, finalLayerOqeRequests: {...state.finalLayerOqeRequests, [xrefSeqLayerKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_OQE_FOR_FINAL_LAYER_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, finalLayerOqeRequests: {...state.finalLayerOqeRequests, [xrefSeqLayerKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_OQE_FOR_FINAL_LAYER_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, finalLayerOqeRequests: {...state.finalLayerOqeRequests, [xrefSeqLayerKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_REQUIRED_VALIDATIONS_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, requiredValidations: {...state.requiredValidations, [processTypeRouting]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_REQUIRED_VALIDATIONS_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, requiredValidations: {...state.requiredValidations, [processTypeRouting]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_REQUIRED_VALIDATIONS_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, requiredValidations: {...state.requiredValidations, [processTypeRouting]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_OVERRIDES_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, overrides: {...state.overrides, [xrefSeqPTKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_OVERRIDES_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, overrides: {...state.overrides, [xrefSeqPTKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_OVERRIDES_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, overrides: {...state.overrides, [xrefSeqPTKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case INSERT_OVERRIDE_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, insertOverrides: {...state.insertOverrides, [action.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case INSERT_OVERRIDE_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, insertOverrides: {...state.insertOverrides, [action.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case INSERT_OVERRIDE_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, insertOverrides: {...state.insertOverrides, [action.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case DISABLE_OVERRIDE_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, disableOverrides: {...state.disableOverrides, [action.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case DISABLE_OVERRIDE_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, disableOverrides: {...state.disableOverrides, [action.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case DISABLE_OVERRIDE_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, disableOverrides: {...state.disableOverrides, [action.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_OQE_FOR_PROCESS_TYPE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, getOqeForProcessTypeRequests: {...state.getOqeForProcessTypeRequests, [action.processType]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_OQE_FOR_PROCESS_TYPE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, getOqeForProcessTypeRequests: {...state.getOqeForProcessTypeRequests, [action.processType]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_OQE_FOR_PROCESS_TYPE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, getOqeForProcessTypeRequests: {...state.getOqeForProcessTypeRequests, [action.processType]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_XREFS_SIGN_DATA_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return { ...state, getXREFsSignDataRequests: { ...state.getXREFsSignDataRequests, [processTypeHull]: { ...DEFAULT_REQUEST_PROPS(action) } } };
        case GET_XREFS_SIGN_DATA_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return { ...state, getXREFsSignDataRequests: { ...state.getXREFsSignDataRequests, [processTypeHull]: { ...DEFAULT_SUCCESS_PROPS(action) } } };
        case GET_XREFS_SIGN_DATA_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return { ...state, getXREFsSignDataRequests: { ...state.getXREFsSignDataRequests, [processTypeHull]: { ...DEFAULT_FAILURE_PROPS(action) } } };

        case BI_METALLIC_VALIDATION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return { ...state, biMetallicValidationRequests: { ...state.biMetallicValidationRequests, [biMetallicPreHeatKey]: { ...DEFAULT_REQUEST_PROPS(action) } } };
        case BI_METALLIC_VALIDATION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return { ...state, biMetallicValidationRequests: { ...state.biMetallicValidationRequests, [biMetallicPreHeatKey]: { ...DEFAULT_SUCCESS_PROPS(action) } } };
        case BI_METALLIC_VALIDATION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return { ...state, biMetallicValidationRequests: { ...state.biMetallicValidationRequests, [biMetallicPreHeatKey]: { ...DEFAULT_FAILURE_PROPS(action) } } };

        default:
            return state;
    }
}