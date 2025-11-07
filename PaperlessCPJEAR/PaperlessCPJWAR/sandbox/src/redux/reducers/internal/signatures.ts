import {DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS} from "..";
import {
    AdminUpdateReworkState,
    CPJSignaturesState,
    CutChitSignaturesState,
    ExecuteSignState,
    GetNextStateWithConditionCheckState,
    PendingSignaturesState,
    ReworkSignaturesState,
    validateMultipleSignersState
} from "../../../model";
import {
    GET_ALL_CPJ_SIGNATURES_ACTION_TYPES,
    GET_NEXT_STATE_WITH_CONDITION_CHECK_ACTION_TYPES,
    GET_PENDING_SIGNATURES_ACTION_TYPES,
    GET_SIGNATURES_FOR_CUT_CHIT_ACTION_TYPES,
    GET_SIGNATURES_FOR_REWORK_ACTION_TYPES,
    GET_VALIDATE_MULTIPLE_SIGNS_ACTION_TYPES,
    POST_ADMIN_UPDATE_REWORK_ACTION_TYPES,
    POST_EXECUTE_HYBRID_SIGN_ACTION_TYPES,
    POST_EXECUTE_SIGN_ACTION_TYPES
} from "../../actions";
import {NET_STATUS} from "../../common";

interface PendingSignaturesByXrefSeqState {
    [key: string]: PendingSignaturesState
}

interface CPJSignaturesByXrefSeqState {
    [key: string]: CPJSignaturesState
}

interface ReworkSignaturesByXrefSeqProcType {
    [key: string]: ReworkSignaturesState
}
interface CutChitSignaturesByXrefSeqProcType {
    [key: string]: CutChitSignaturesState
}

interface ExecuteSignJointHullState {
    [key: string]: ExecuteSignState
}

interface AdminUpdateReworkBySeqPTState {
    [key: string]: AdminUpdateReworkState
}

interface GetNextStateWithConditionCheckByJTLTState {
    [key: string]: GetNextStateWithConditionCheckState
}

interface ValidateMultipleSignersByXrefSeqPTRouteBadgeState {
    [key: string]: validateMultipleSignersState
}

interface IDefaultState {
    pendingSignatures: PendingSignaturesByXrefSeqState,
    cpjSignatures: CPJSignaturesByXrefSeqState,
    reworkSignatures: ReworkSignaturesByXrefSeqProcType,
    cutChitSignatures: CutChitSignaturesByXrefSeqProcType,
    executeSignRequests: ExecuteSignJointHullState,
    adminUpdateReworkRequests: AdminUpdateReworkBySeqPTState,
    getNextStateWithConditionCheckRequests: GetNextStateWithConditionCheckByJTLTState,
    validateMultipleSingersRequests: ValidateMultipleSignersByXrefSeqPTRouteBadgeState
}

const defaultState: IDefaultState = {
    pendingSignatures: {},
    cpjSignatures: {},
    reworkSignatures: {},
    cutChitSignatures: {},
    executeSignRequests: {},
    adminUpdateReworkRequests: {},
    getNextStateWithConditionCheckRequests: {},
    validateMultipleSingersRequests: {}
};

export default function signaturesReducer(state: IDefaultState = defaultState, action: any): IDefaultState {
    const xrefSeqKey = `${action?.xref}_${action?.seq}`;
    const cpjKey = action?.seq ? xrefSeqKey : action?.xref;
    const reworkKey = `${action?.xref}_${action?.seq}_${action?.processType}`;
    const cutChitKey = `${action?.xref}_${action?.seq}_${action?.processType}`;
    const jointHullKey = `${action?.jointNumber}_${action?.hull}`;
    const seqPTKey = `${action?.previousSeq}_${action?.processType}`;
    const jtLTKey = `${action?.jointType}_${action?.leadTrade}_${action?.id || ''}`;
    const xrefSeqPtRoutingBadgeKey = `${action?.xref}_${action?.seq}_${action?.processType}_${action?.currentRouting}_${action?.userBadge}`;

    switch (action.type) {

        case GET_PENDING_SIGNATURES_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {
                ...state,
                pendingSignatures: {...state.pendingSignatures, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}
            };
        case GET_PENDING_SIGNATURES_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {
                ...state,
                pendingSignatures: {...state.pendingSignatures, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}
            };
        case GET_PENDING_SIGNATURES_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {
                ...state,
                pendingSignatures: {...state.pendingSignatures, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}
            };

        case GET_ALL_CPJ_SIGNATURES_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, cpjSignatures: {...state.cpjSignatures, [cpjKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ALL_CPJ_SIGNATURES_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, cpjSignatures: {...state.cpjSignatures, [cpjKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ALL_CPJ_SIGNATURES_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, cpjSignatures: {...state.cpjSignatures, [cpjKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_SIGNATURES_FOR_REWORK_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {
                ...state,
                reworkSignatures: {...state.reworkSignatures, [reworkKey]: {...DEFAULT_REQUEST_PROPS(action)}}
            };
        case GET_SIGNATURES_FOR_REWORK_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {
                ...state,
                reworkSignatures: {...state.reworkSignatures, [reworkKey]: {...DEFAULT_SUCCESS_PROPS(action)}}
            };
        case GET_SIGNATURES_FOR_REWORK_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {
                ...state,
                reworkSignatures: {...state.reworkSignatures, [reworkKey]: {...DEFAULT_FAILURE_PROPS(action)}}
            };

        case GET_SIGNATURES_FOR_CUT_CHIT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, cutChitSignatures: {...state.cutChitSignatures, [cutChitKey]: {...DEFAULT_REQUEST_PROPS(action)}}}
        case GET_SIGNATURES_FOR_CUT_CHIT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, cutChitSignatures: {...state.cutChitSignatures, [cutChitKey]: {...DEFAULT_SUCCESS_PROPS(action)}}}
        case GET_SIGNATURES_FOR_CUT_CHIT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, cutChitSignatures: {...state.cutChitSignatures, [cutChitKey]: {...DEFAULT_FAILURE_PROPS(action)}}}


        case POST_EXECUTE_SIGN_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {
                ...state,
                executeSignRequests: {...state.executeSignRequests, [jointHullKey]: {...DEFAULT_REQUEST_PROPS(action)}}
            };
        case POST_EXECUTE_SIGN_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {
                ...state,
                executeSignRequests: {...state.executeSignRequests, [jointHullKey]: {...DEFAULT_SUCCESS_PROPS(action)}}
            };
        case POST_EXECUTE_SIGN_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {
                ...state,
                executeSignRequests: {...state.executeSignRequests, [jointHullKey]: {...DEFAULT_FAILURE_PROPS(action)}}
            };

        //PMO-798 - FLEXHOSE
        case POST_EXECUTE_HYBRID_SIGN_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {
                ...state,
                executeSignRequests: {...state.executeSignRequests, [jointHullKey]: {...DEFAULT_REQUEST_PROPS(action)}}
            };
        case POST_EXECUTE_HYBRID_SIGN_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {
                ...state,
                executeSignRequests: {...state.executeSignRequests, [jointHullKey]: {...DEFAULT_SUCCESS_PROPS(action)}}
            };
        case POST_EXECUTE_HYBRID_SIGN_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {
                ...state,
                executeSignRequests: {...state.executeSignRequests, [jointHullKey]: {...DEFAULT_FAILURE_PROPS(action)}}
            };

        case POST_ADMIN_UPDATE_REWORK_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {
                ...state,
                adminUpdateReworkRequests: {
                    ...state.adminUpdateReworkRequests,
                    [seqPTKey]: {...DEFAULT_REQUEST_PROPS(action)}
                }
            };
        case POST_ADMIN_UPDATE_REWORK_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {
                ...state,
                adminUpdateReworkRequests: {
                    ...state.adminUpdateReworkRequests,
                    [seqPTKey]: {...DEFAULT_SUCCESS_PROPS(action)}
                }
            };
        case POST_ADMIN_UPDATE_REWORK_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {
                ...state,
                adminUpdateReworkRequests: {
                    ...state.adminUpdateReworkRequests,
                    [seqPTKey]: {...DEFAULT_FAILURE_PROPS(action)}
                }
            };

        case GET_NEXT_STATE_WITH_CONDITION_CHECK_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {
                ...state,
                getNextStateWithConditionCheckRequests: {
                    ...state.getNextStateWithConditionCheckRequests,
                    [jtLTKey]: {...DEFAULT_REQUEST_PROPS(action)}
                }
            };
        case GET_NEXT_STATE_WITH_CONDITION_CHECK_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {
                ...state,
                getNextStateWithConditionCheckRequests: {
                    ...state.getNextStateWithConditionCheckRequests,
                    [jtLTKey]: {...DEFAULT_SUCCESS_PROPS(action)}
                }
            };
        case GET_NEXT_STATE_WITH_CONDITION_CHECK_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {
                ...state,
                getNextStateWithConditionCheckRequests: {
                    ...state.getNextStateWithConditionCheckRequests,
                    [jtLTKey]: {...DEFAULT_FAILURE_PROPS(action)}
                }
            };

        case GET_VALIDATE_MULTIPLE_SIGNS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {
                ...state,
                validateMultipleSingersRequests: {
                    ...state.validateMultipleSingersRequests,
                    [xrefSeqPtRoutingBadgeKey]: {...DEFAULT_REQUEST_PROPS(action)}
                }
            };
        case GET_VALIDATE_MULTIPLE_SIGNS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {
                ...state,
                validateMultipleSingersRequests: {
                    ...state.validateMultipleSingersRequests,
                    [xrefSeqPtRoutingBadgeKey]: {...DEFAULT_SUCCESS_PROPS(action)}
                }
            };
        case GET_VALIDATE_MULTIPLE_SIGNS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {
                ...state,
                validateMultipleSingersRequests: {
                    ...state.validateMultipleSingersRequests,
                    [xrefSeqPtRoutingBadgeKey]: {...DEFAULT_FAILURE_PROPS(action)}
                }
            };

        default:
            return state;
    }
}
