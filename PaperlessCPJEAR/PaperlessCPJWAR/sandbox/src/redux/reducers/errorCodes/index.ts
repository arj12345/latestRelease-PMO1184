import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "..";
import { ErrorCodeState } from "../../../model";
import { GET_ERROR_CODE_ACTION_TYPES, GET_ALL_ERROR_CODES_ACTION_TYPES } from "../../actions";
import { NET_STATUS } from "../../common";

interface ErrorCodeByIdState {
    [key: string]: ErrorCodeState
}

interface IDefaultState {
    errorCodeRequests: ErrorCodeByIdState
    allErrorCodesRequest: ErrorCodeState
}

const defaultState: IDefaultState = {
    errorCodeRequests: {},
    allErrorCodesRequest: {} as ErrorCodeState
};

export default function errorCodesReducer(state: IDefaultState = defaultState, action: any) {
    const errorCodeRequestKey = action?.errorId;

    switch(action.type) {
        case GET_ERROR_CODE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, errorCodeRequests: {...state.errorCodeRequests, [errorCodeRequestKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERROR_CODE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, errorCodeRequests: {...state.errorCodeRequests, [errorCodeRequestKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERROR_CODE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, errorCodeRequests: {...state.errorCodeRequests, [errorCodeRequestKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ALL_ERROR_CODES_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, allErrorCodesRequest: {...DEFAULT_REQUEST_PROPS(action)}};
        case GET_ALL_ERROR_CODES_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, allErrorCodesRequest: {...DEFAULT_SUCCESS_PROPS(action)}};
        case GET_ALL_ERROR_CODES_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, allErrorCodesRequest: {...DEFAULT_FAILURE_PROPS(action)}};

        default:
            return state;
    }
}
