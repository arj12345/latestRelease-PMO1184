import { GET_ALL_CPJ_SIGNATURES, GET_NEXT_STATE_WITH_CONDITION_CHECK, GET_PENDING_SIGNATURES, GET_SIGNATURES_FOR_CUT_CHIT, GET_SIGNATURES_FOR_REWORK, GET_VALIDATE_MULTIPLE_SIGNS, POST_ADMIN_UPDATE_REWORK, POST_EXECUTE_HYBRID_SIGN, POST_EXECUTE_SIGN } from "../../../constants/Urls";
import { AdminUpdateReworkRequestParams, GetNextStateWithConditionCheckParams, SignWithOQESRequestParams } from "../../../model";
import { Options, createActionTypes, genericRequest, reportAndReject, selectCachedDataOnceResolved, shouldReload } from "../../common";
import { selectAdminUpdateReworkRequest, selectCPJSignatures, selectCutChitSignatures, selectExecuteSignRequest, selectGetNextStateWithConditionCheckRequest, selectPendingSignatures, selectReworkSignatures, selectValidateMultipleSignersRequest } from "../../selectors";
import { DispatchType, RootState } from "../../store";

export const GET_PENDING_SIGNATURES_ACTION_TYPES = createActionTypes('GET_PENDING_SIGNATURES_ACTION_TYPES');
export const getPendingSignatures = (userOptions: Options, xref: string, seq: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        if (!xref || !seq) {
            return reportAndReject(dispatch, 'Unable to fetch Pending Signatures with unknown xref or seq.')
        }
        const options = userOptions;
        const cache = selectPendingSignatures(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_PENDING_SIGNATURES_ACTION_TYPES,
                            options,
                            {method: 'get', url: GET_PENDING_SIGNATURES(xref, seq)},
                            {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_ALL_CPJ_SIGNATURES_ACTION_TYPES = createActionTypes('GET_ALL_CPJ_SIGNATURES_ACTION_TYPES');
export const getAllCPJSignatures = (userOptions: Options, xref: string, seq?: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        if (!xref) {
            return reportAndReject(dispatch, 'Unable to fetch CPJ Signatures with unknown xref.')
        }
        const options = userOptions;
        const cache = selectCPJSignatures(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ALL_CPJ_SIGNATURES_ACTION_TYPES,
                            options,
                            {method: 'get', url: GET_ALL_CPJ_SIGNATURES(xref, seq)},
                            {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_SIGNATURES_FOR_REWORK_ACTION_TYPES = createActionTypes('GET_SIGNATURES_FOR_REWORK_ACTION_TYPES');
export const getReworkSignatures = (userOptions: Options, xref: string, seq: string, processType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        if (!xref || !seq || !processType) {
            return reportAndReject(dispatch, 'Unable to fetch Rework Signatures with unknown xref, seq, or processType.')
        }
        const options = userOptions;
        const cache = selectReworkSignatures(getState(), xref, seq, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_SIGNATURES_FOR_REWORK_ACTION_TYPES,
                            options,
                            {method: 'get', url: GET_SIGNATURES_FOR_REWORK(xref, seq, processType)},
                            {xref, seq, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_SIGNATURES_FOR_CUT_CHIT_ACTION_TYPES = createActionTypes('GET_SIGNATURES_FOR_CUT_CHIT_ACTION_TYPES');
export const getCutChitSignatures = (userOptions: Options, xref: string, seq: string, processType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        if (!xref || !seq || !processType) {
            return reportAndReject(dispatch, 'Unable to fetch Rework Signatures with unknown xref, seq, or processType.')
        }
        const options = userOptions;
        const cache = selectCutChitSignatures(getState(), xref, seq, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_SIGNATURES_FOR_CUT_CHIT_ACTION_TYPES,
                            options,
                            {method: 'get', url: GET_SIGNATURES_FOR_CUT_CHIT(xref, seq, processType)},
                            {xref, seq, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const POST_EXECUTE_SIGN_ACTION_TYPES = createActionTypes('POST_EXECUTE_SIGN_ACTION_TYPES');
export const postExecuteSign = (userOptions: Options, executeSignRequestParams: SignWithOQESRequestParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {jointNumber, hull} = executeSignRequestParams;
        const options = userOptions;
        const cache = selectExecuteSignRequest(getState(), jointNumber, hull);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(POST_EXECUTE_SIGN_ACTION_TYPES,
                                           options,
                                           {method: 'post', url: POST_EXECUTE_SIGN, data: executeSignRequestParams},
                                           {jointNumber, hull}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

//PMO-798 - FLEXHOSE
export const POST_EXECUTE_HYBRID_SIGN_ACTION_TYPES = createActionTypes('POST_EXECUTE_HYBRID_SIGN_ACTION_TYPES');
export const postExecuteHybridSign = (userOptions: Options, executeSignRequestParams: SignWithOQESRequestParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {jointNumber, hull} = executeSignRequestParams;
        const options = userOptions;
        const cache = selectExecuteSignRequest(getState(), jointNumber, hull);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(POST_EXECUTE_HYBRID_SIGN_ACTION_TYPES,
                                           options,
                                        //    {method: 'post', url: POST_EXECUTE_SIGN, data: executeSignRequestParams},
                                           {method: 'post', url: POST_EXECUTE_HYBRID_SIGN, data: executeSignRequestParams},
                                           {jointNumber, hull}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const POST_ADMIN_UPDATE_REWORK_ACTION_TYPES = createActionTypes('POST_ADMIN_UPDATE_REWORK_ACTION_TYPES');
export const postAdminUpdateRework = (userOptions: Options, adminUpdateReworkRequestParams: AdminUpdateReworkRequestParams) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {previousSeq, processType} = adminUpdateReworkRequestParams;
        const options = userOptions;
        const cache = selectAdminUpdateReworkRequest(getState(), previousSeq, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(POST_ADMIN_UPDATE_REWORK_ACTION_TYPES,
                                           options,
                                           {method: 'post', url: POST_ADMIN_UPDATE_REWORK, data: adminUpdateReworkRequestParams},
                                           {previousSeq, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_NEXT_STATE_WITH_CONDITION_CHECK_ACTION_TYPES = createActionTypes('GET_NEXT_STATE_WITH_CONDITION_CHECK_ACTION_TYPES');
export const getNextStateWithConditionCheck = (userOptions: Options, getNextStateWithConditionCheckParams: GetNextStateWithConditionCheckParams, id?: number) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const {jointType, leadTrade} = getNextStateWithConditionCheckParams;
        const options = userOptions;
        const cache = selectGetNextStateWithConditionCheckRequest(getState(), jointType, leadTrade, id);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_NEXT_STATE_WITH_CONDITION_CHECK_ACTION_TYPES,
                                           options,
                                           {method: 'post', url: GET_NEXT_STATE_WITH_CONDITION_CHECK, data: getNextStateWithConditionCheckParams},
                                           {jointType, leadTrade, id}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_VALIDATE_MULTIPLE_SIGNS_ACTION_TYPES = createActionTypes('GET_VALIDATE_MULTIPLE_SIGNS_ACTION_TYPES');
export const getValidateMultipleSigns = (userOptions: Options, xref: string, seq: string, processType: string, currentRouting: string, userBadge: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectValidateMultipleSignersRequest(getState(), xref, seq, processType, currentRouting, userBadge);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_VALIDATE_MULTIPLE_SIGNS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_VALIDATE_MULTIPLE_SIGNS(xref, seq, processType, currentRouting, userBadge)},
                                           {xref, seq, processType, currentRouting, userBadge}));
        } else {
            return selectCachedDataOnceResolved(cache)
        }
    }
}