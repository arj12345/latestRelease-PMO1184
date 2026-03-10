import {
    ADD_COMMENT_TO_ERS_CPJ, DELETE_ATTACHMENT,
    DELETE_PPPLS_RECORDS,
    DISABLE_OVERRIDE,
    INSERT_OVERRIDE,
    GET_ALL_ERS_DATA_FOR_PROCESS,
    GET_ATTACHMENT_BLOB,
    GET_ATTACHMENTS,
    GET_CURRENT_LAYER,
    GET_ERS_OVERALL_DATA,
    GET_ERS_OVERALL_SEQ_DATA,
    GET_LEAD_THICKNESS,
    GET_NUMBER_OF_LEAD_LAYERS,
    GET_OQE_FOR_FINAL_LAYER,
    GET_OVERRIDES,
    GET_POLY_FIRST_LAYER_TYPE,
    GET_REQUIRED_VALIDATIONS,
    GET_STOP_LIGHT_STATUS,
    GET_STOP_LIGHT_STATUSES,
    GET_THICKNESS_SUMMARY,
    GET_THICKNESS_SUMMARYS,
    GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN,
    INITIATE_CPJ_JOINT,
    INITIATE_CPJ_PROPERTIES,
    INSERT_ATTACHMENT,
    IS_ERS_UP_TO_DATE,
    KICK_ATTACHMENT,
    POST_CPJ_CUT_CHIT,
    POST_KAFKA_EVENT,
    UPDATE_ADMIN_AUDITORIAL, GET_OQE_FOR_PROCESS_TYPE, GET_XREFS_SIGN_DATA, BI_METALLIC_VALIDATION
} from "../../../constants/Urls";
import {
    AttachmentParams,
    CutChitRequestParams,
    Override,
    DisableOverride,
    DeleteOrDeactivateAttachmentParams,
    ERSUpToDateParams,
    GetAttachmentBlobsParams,
    GetKafkaCodeRequest,
    InitializeJointRequestParams,
    KafkaMessageRequest,
    UpdateAdminAuditorialParams
} from "../../../model/internal/Miscellaneous";
import {createActionTypes, genericRequest, Options, selectCachedDataOnceResolved, shouldReload} from "../../common";
import {
    selectAttachmentBlobs,
    selectAttachments,
    selectCheckWelderCountRequest,
    selectCurrentLayer,
    selectCutChitRequest,
    selectDeleteAttachmentRequest,
    selectERSOverallData,
    selectERSOverallSeqData,
    selectFinalLayerOqeRequest,
    selectIsERSUpToDate,
    selectKafkaCodeForEvent,
    selectKickAttachmentRequest,
    selectLeadThickness,
    selectNumberOfLeadLayers,
    selectOverrides,
    selectDisableOverride,
    selectInsertOverride,
    selectPolyFirstLayerType,
    selectPostedKafkaEvent,
    selectProcessData,
    selectRequiredValidations,
    selectStopLightStatus,
    selectStopLightStatuses,
    selectSummaryThicknessData,
    selectThicknessSummarysData,
    selectGetOqeForProcessTypeRequest,
    selectXREFsSignDataRequest,
    selectCpjTemperatures,
    selectBiMetallicValidationRequest
} from "../../selectors";
import {DispatchType, RootState} from "../../store";
import {AddCommentToErsCpjParameters} from "../../../model/ers/Ers";
import {PROCESS_TYPES} from "../../../constants/Strings";

export const GET_ATTACHMENTS_ACTION_TYPES = createActionTypes('GET_ATTACHMENT_ACTION_TYPES');
export const getAttachments = (userOptions: Options, xref: string, processType:string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectAttachments(getState(), xref, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ATTACHMENTS_ACTION_TYPES,
                options,
                {method: 'get', url: GET_ATTACHMENTS(xref, processType)},
                {xref, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_ATTACHMENT_BLOBS_ACTION_TYPES = createActionTypes('GET_ATTACHMENT_BLOBS_ACTION_TYPES');
export const getAttachmentBlobs = (userOptions: Options, params: GetAttachmentBlobsParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {xrefId: xref} = params;
        const options = userOptions;
        const cache = selectAttachmentBlobs(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ATTACHMENTS_ACTION_TYPES,
                                           options,
                             {method: 'post', url: GET_ATTACHMENT_BLOB, data: params},
                          {xref}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const INSERT_ATTACHMENT_ACTION_TYPES = createActionTypes('INSERT_ATTACHMENT_ACTION_TYPES');
export const insertAttachment = (userOptions: Options, attachment: AttachmentParams) => {
    return async (dispatch: DispatchType) => {
        const {xrefId: xref} = attachment.id;
        const {processType} = attachment;
        return dispatch(genericRequest(INSERT_ATTACHMENT_ACTION_TYPES,
                                       userOptions,
                         {method: "post", url: INSERT_ATTACHMENT, data: attachment},
                      {xref, processType}));
    }
};

export const KICK_ATTACHMENT_ACTION_TYPES = createActionTypes('KICK_ATTACHMENT_ACTION_TYPES');
export const kickAttachment = (userOptions: Options, params: DeleteOrDeactivateAttachmentParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {attachmentId} = params;
        const attachmentIdString = attachmentId.toString();
        const cache = selectKickAttachmentRequest(getState(), attachmentId);
        if (!cache) {
            return dispatch(genericRequest(KICK_ATTACHMENT_ACTION_TYPES,
                                           userOptions,
                             {method: "post", url: KICK_ATTACHMENT, data: params},
                          {attachmentId: attachmentIdString}));
        }
    }
};

export const DELETE_ATTACHMENT_ACTION_TYPES = createActionTypes('DELETE_ATTACHMENT_ACTION_TYPES');
export const deleteAttachment = (userOptions: Options, params: DeleteOrDeactivateAttachmentParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {attachmentId} = params;
        const attachmentIdString = attachmentId.toString();
        const cache = selectDeleteAttachmentRequest(getState(), attachmentId);
        if (!cache) {
            return dispatch(genericRequest(DELETE_ATTACHMENT_ACTION_TYPES,
                                           userOptions,
                             {method: "post", url: DELETE_ATTACHMENT, data: params},
                          {attachmentId: attachmentIdString}));
        }

    }
};

export const GET_OVERRIDES_TYPES = createActionTypes('GET_OVERRIDES_TYPES');
export const getOverrides = (userOptions: Options, xref: string, seq: string, processType:string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectOverrides(getState(), xref, seq, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_OVERRIDES_TYPES,
                                           options,
                                           {method: 'get', url: GET_OVERRIDES(xref, seq, processType)},
                                           {xref, seq, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const INSERT_OVERRIDE_TYPES = createActionTypes('INSERT_OVERRIDE_TYPES');
export const insertOverride = (userOptions: Options, insertOverrideParams: Override, xref: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectInsertOverride(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if(shouldExecute) {
            return dispatch(genericRequest(INSERT_OVERRIDE_TYPES,
                options,
                {method: 'post', url: INSERT_OVERRIDE, data: insertOverrideParams}, {xref}));
        }
        else{
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const DISABLE_OVERRIDE_TYPES = createActionTypes('DISABLE_OVERRIDE_TYPES');
export const disableOverride = (userOptions: Options, disableOverrideParams: DisableOverride, xref: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectDisableOverride(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if(shouldExecute) {
            return dispatch(genericRequest(DISABLE_OVERRIDE_TYPES,
                options,
                {method: 'post', url: DISABLE_OVERRIDE, data: disableOverrideParams}, {xref}));
        }
        else{
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_REQUIRED_VALIDATIONS_TYPES = createActionTypes('GET_REQUIRED_VALIDATIONS_TYPES');
export const getRequiredValidations = (userOptions: Options, processType: string, routing: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectRequiredValidations(getState(), processType, routing);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_REQUIRED_VALIDATIONS_TYPES,
                                           options,
                                           {method: 'get', url: GET_REQUIRED_VALIDATIONS(processType, routing)},
                                           {processType, routing}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_ERS_OVERALL_DATA_ACTION_TYPES = createActionTypes('GET_ERS_OVERALL_DATA_ACTION_TYPES');
export const getERSOverallData = (userOptions: Options, xref: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectERSOverallData(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ERS_OVERALL_DATA_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_ERS_OVERALL_DATA(xref)},
                                           {xref}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_ERS_OVERALL_SEQ_DATA_ACTION_TYPES = createActionTypes('GET_ERS_OVERALL_SEQ_DATA_ACTION_TYPES');
export const getERSOverallSeqData = (userOptions: Options, xref: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectERSOverallSeqData(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ERS_OVERALL_SEQ_DATA_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_ERS_OVERALL_SEQ_DATA(xref)},
                                           {xref}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const UPDATE_ADMIN_AUDITORIAL_ACTION_TYPES = createActionTypes('UPDATE_ADMIN_AUDITORIAL_ACTION_TYPES');
export const updateAdminAuditorial = (userOptions: Options, userId: string, postBody: UpdateAdminAuditorialParams) => {
    return async (dispatch: DispatchType) => {
        return dispatch(genericRequest(UPDATE_ADMIN_AUDITORIAL_ACTION_TYPES,
                                       userOptions,
                                       {method: 'post', url: UPDATE_ADMIN_AUDITORIAL, data: postBody},
                                       {userId}));
    }
};

export const DELETE_PPPLS_RECORDS_ACTION_TYPES = createActionTypes('DELETE_PPLS_RECORDS_ACTION_TYPES');
export const deletePPLSRecords = (userOptions: Options, xref: string, seq: string, processType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectERSOverallSeqData(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(DELETE_PPPLS_RECORDS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: DELETE_PPPLS_RECORDS(xref, seq, processType)},
                                           {xref, seq, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const IS_ERS_UP_TO_DATE_ACTION_TYPES = createActionTypes('IS_ERS_UP_TO_DATE_ACTION_TYPES');
export const isERSUpToDate = (userOptions: Options, postBody: ERSUpToDateParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {xref} = postBody;
        const options = userOptions;
        const cache = selectIsERSUpToDate(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(IS_ERS_UP_TO_DATE_ACTION_TYPES,
                                           options,
                                           {method: 'post', url: IS_ERS_UP_TO_DATE, data: postBody},
                                           {xref}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_THICKNESS_SUMMARY_ACTION_TYPES = createActionTypes('GET_THICKNESS_SUMMARY_ACTION_TYPES');
export const getThicknessSummary = (userOptions: Options, xref: string, seq: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectSummaryThicknessData(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_THICKNESS_SUMMARY_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_THICKNESS_SUMMARY(xref, seq)},
                                           {xref, seq}))
                                           .catch((error)=>{
                                            console.log(error)
                                           })
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_THICKNESS_SUMMARYS_ACTION_TYPES = createActionTypes('GET_THICKNESS_SUMMARYS_ACTION_TYPES');
export const getThicknessSummarys = (userOptions: Options, xref: string, seq: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectThicknessSummarysData(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_THICKNESS_SUMMARYS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_THICKNESS_SUMMARYS(xref, seq)},
                                           {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_STOP_LIGHT_STATUS_ACTION_TYPES = createActionTypes('GET_STOP_LIGHT_STATUS_ACTION_TYPES');
export const getStopLightStatus = (userOptions: Options, xref: string, seq: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectStopLightStatus(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_STOP_LIGHT_STATUS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_STOP_LIGHT_STATUS(xref, seq)},
                                           {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_STOP_LIGHT_STATUSES_ACTION_TYPES = createActionTypes('GET_STOP_LIGHT_STATUSES_ACTION_TYPES');
export const getStopLightStatuses = (userOptions: Options, xref: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectStopLightStatuses(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_STOP_LIGHT_STATUSES_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_STOP_LIGHT_STATUSES(xref)},
                                           {xref}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_NUMBER_OF_LEAD_LAYERS_ACTION_TYPES = createActionTypes('GET_NUMBER_OF_LEAD_LAYERS_ACTION_TYPES');
export const getNumberOfLeadLayers = (userOptions: Options, xref: string, seq: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectNumberOfLeadLayers(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_NUMBER_OF_LEAD_LAYERS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_NUMBER_OF_LEAD_LAYERS(xref, seq)},
                                           {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_POLY_FIRST_LAYER_TYPE_ACTION_TYPES = createActionTypes('GET_POLY_FIRST_LAYER_TYPE_ACTION_TYPES');
export const getPolyFirstLayerType = (userOptions: Options, xref: string, seq: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectPolyFirstLayerType(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_POLY_FIRST_LAYER_TYPE_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_POLY_FIRST_LAYER_TYPE(xref, seq)},
                                           {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_LEAD_THICKNESS_ACTION_TYPES = createActionTypes('GET_LEAD_THICKNESS_ACTION_TYPES');
export const getLeadThickness = (userOptions: Options, xref: string, seq: string, processType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectLeadThickness(getState(), xref, seq, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_LEAD_THICKNESS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_LEAD_THICKNESS(xref, seq, processType)},
                                           {xref, seq, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_ALL_ERS_DATA_FOR_PROCESS_ACTION_TYPES = createActionTypes('GET_ALL_ERS_DATA_FOR_PROCESS_ACTION_TYPES');
export const gatherAllProcessData = (userOptions: Options, xref: string, seq: string, processType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectProcessData(getState(), xref, seq, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ALL_ERS_DATA_FOR_PROCESS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_ALL_ERS_DATA_FOR_PROCESS(xref, seq, processType)},
                                           {xref, seq, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_CURRENT_LAYER_ACTION_TYPES = createActionTypes('GET_CURRENT_LAYER_ACTION_TYPES');
export const getCurrentLayer = (userOptions: Options, xref: string, seq: string, processType: string, currentRouting: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectCurrentLayer(getState(), xref, seq, processType, currentRouting);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_CURRENT_LAYER_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_CURRENT_LAYER(xref, seq, processType, currentRouting)},
                                           {xref, seq, processType, currentRouting}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const POST_KAFKA_EVENT_ACTION_TYPES = createActionTypes('POST_KAFKA_EVENT_ACTION_TYPES');
export const postKafkaEvent = (userOptions: Options, kafkaEventParams: KafkaMessageRequest) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {xref, sequence} = kafkaEventParams;
        const options = userOptions;
        const cache = selectPostedKafkaEvent(getState(), xref, sequence);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(POST_KAFKA_EVENT_ACTION_TYPES,
                            options,
                            {method: 'post', url: POST_KAFKA_EVENT, data: kafkaEventParams},
                            {xref, sequence}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_KAFKA_CODE_FOR_EVENT_ACTION_TYPES = createActionTypes('GET_KAFKA_CODE_FOR_EVENT_ACTION_TYPES');
export const getKafkaCodeForEvent = (userOptions: Options, kafkaEventCodeRequestParams: GetKafkaCodeRequest) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {action, processType} = kafkaEventCodeRequestParams;
        const options = userOptions;
        const cache = selectKafkaCodeForEvent(getState(), action, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_KAFKA_CODE_FOR_EVENT_ACTION_TYPES,
                                           options,
                                           {method: 'post', url: POST_KAFKA_EVENT, data: kafkaEventCodeRequestParams},
                                           {action, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const ADD_COMMENT_TO_ERS_CPJ_ACTION_TYPES = createActionTypes('ADD_COMMENT_TO_ERS_CPJ_ACTION_TYPES');
export const addCommentToErsCpj = (userOptions: Options, addCommentToErsCpjParameters: AddCommentToErsCpjParameters) => {
    return async (dispatch: DispatchType) => {
        const options = userOptions;
        const {id: {xrefId: xref, xrefSeq: seq}} = addCommentToErsCpjParameters;
        return dispatch(genericRequest(ADD_COMMENT_TO_ERS_CPJ_ACTION_TYPES,
                                       options,
                                       {method: 'post', url: ADD_COMMENT_TO_ERS_CPJ(xref), data: addCommentToErsCpjParameters},
                                       {xref, seq}));
    }
};

export const INITIATE_CPJ_JOINT_ACTION_TYPES = createActionTypes('INITIATE_CPJ_JOINT_ACTION_TYPES');
export const initiateCPJJoint = (userOptions: Options, initializeJointRequestParams: InitializeJointRequestParams) => {
    return async (dispatch: DispatchType) => {
        const options = userOptions;
        const {xrefId: xref, currentXrefSeq: seq} = initializeJointRequestParams.overallData;
        return dispatch(genericRequest(INITIATE_CPJ_JOINT_ACTION_TYPES,
                                       options,
                                       {method: 'post', url: INITIATE_CPJ_JOINT, data: initializeJointRequestParams},
                                       {xref, seq}));
    }
};

export const INITIATE_CPJ_PROPERTIES_ACTION_TYPES = createActionTypes('INITIATE_CPJ_PROPERTIES_ACTION_TYPES');
export const initializeProperties = (userOptions: Options) => {
    return async (dispatch: DispatchType) => {
        const options = userOptions;
        return dispatch(genericRequest(INITIATE_CPJ_PROPERTIES_ACTION_TYPES,
                                       options,
                                       {method: 'get', url: INITIATE_CPJ_PROPERTIES}));
    }
};

export const POST_CPJ_CUT_CHIT_ACTION_TYPES = createActionTypes('POST_CPJ_CUT_CHIT_ACTION_TYPES');
export const postCPJCutChit = (userOptions: Options, cutChitRequestParams: CutChitRequestParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {xrefId: xref, xrefSeq: seq} = cutChitRequestParams;
        const options = userOptions;
        const cache = selectCutChitRequest(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(POST_CPJ_CUT_CHIT_ACTION_TYPES,
                                           options,
                                           {method: 'post', url: POST_CPJ_CUT_CHIT, data: cutChitRequestParams},
                                           {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN_ACTION_TYPES = createActionTypes('GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN_ACTION_TYPES');
export const checkWelderCountAndFinalSign = (userOptions: Options, xref: string, seq: string, welderCount: string, currentLayer: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectCheckWelderCountRequest(getState(), xref, seq, welderCount, currentLayer);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_WELDER_COUNT_AND_CHECK_FOR_FINAL_SIGN(xref, seq, welderCount, currentLayer)},
                                           {xref, seq, welderCount, currentLayer}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_OQE_FOR_FINAL_LAYER_ACTION_TYPES = createActionTypes('GET_OQE_FOR_FINAL_LAYER_ACTION_TYPES');
export const getOqeForFinalLayer = (userOptions: Options, xref: string, seq: string, currentLayer: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectFinalLayerOqeRequest(getState(), xref, seq, currentLayer);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_OQE_FOR_FINAL_LAYER_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_OQE_FOR_FINAL_LAYER(xref, seq, currentLayer)},
                                           {xref, seq, currentLayer}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_OQE_FOR_PROCESS_TYPE_ACTION_TYPES = createActionTypes("GET_OQE_FOR_PROCESS_TYPE_ACTION_TYPES");
export const getOqeForProcessType = (userOptions: Options, processType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectGetOqeForProcessTypeRequest(getState(), processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_OQE_FOR_PROCESS_TYPE_ACTION_TYPES,
                                           options,
                             {method: "get", url: GET_OQE_FOR_PROCESS_TYPE(processType)},
                          {processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

//PMO-798 - FLEXHOSE
export const GET_XREFS_SIGN_DATA_ACTION_TYPES = createActionTypes("GET_XREFS_SIGN_DATA_ACTION_TYPES");
export const getXREFsSignData = (userOptions: Options, processType: string, hull: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectXREFsSignDataRequest(getState(), processType, hull);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_XREFS_SIGN_DATA_ACTION_TYPES,
                                           options,
                             {method: "get", url: GET_XREFS_SIGN_DATA(processType, hull)},
                          {processType, hull}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const BI_METALLIC_VALIDATION_TYPES = createActionTypes('BI_METALLIC_VALIDATION_TYPES');
export const biMetallicValidation = (userOptions: Options, techSheet: string, thickestDim: string, preHeat: string, jiMaterial: string, jointType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {

        const options = userOptions;
        const cache = selectBiMetallicValidationRequest(getState(), techSheet, thickestDim, preHeat, jiMaterial, jointType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(BI_METALLIC_VALIDATION_TYPES, userOptions, { method: 'get', url: BI_METALLIC_VALIDATION(techSheet, thickestDim, preHeat, jiMaterial, jointType) }, { techSheet, thickestDim, preHeat, jiMaterial, jointType }));
        } else {
            return await selectCachedDataOnceResolved(cache);
        }
    };
};

