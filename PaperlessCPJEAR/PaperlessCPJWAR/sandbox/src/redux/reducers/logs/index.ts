import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "..";
import { LogState } from "../../../model/logs/logs";
import { GET_LOGS_BY_ERROR_CODE_ACTION_TYPES, INSERT_LOG_ACTION_TYPES } from "../../actions/logs/logs";
import { NET_STATUS } from "../../common";

interface LogsByErrorCodeState {
    [key: string]: LogState
}

interface IDefaultState {
    logsByErrorCodeRequests: LogsByErrorCodeState
    insertLogRequest: LogState
}

const defaultState: IDefaultState = {
    logsByErrorCodeRequests: {},
    insertLogRequest: {} as LogState
};

export default function logsReducer(state: IDefaultState = defaultState, action: any) {
    const errorCodeKey = action?.errorCode;

    switch(action.type) {
        case GET_LOGS_BY_ERROR_CODE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, logsByErrorCodeRequests: {...state.logsByErrorCodeRequests, [errorCodeKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_LOGS_BY_ERROR_CODE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, logsByErrorCodeRequests: {...state.logsByErrorCodeRequests, [errorCodeKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_LOGS_BY_ERROR_CODE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, logsByErrorCodeRequests: {...state.logsByErrorCodeRequests, [errorCodeKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case INSERT_LOG_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, insertLogRequest: {...DEFAULT_REQUEST_PROPS(action)}};
        case INSERT_LOG_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, insertLogRequest: {...DEFAULT_SUCCESS_PROPS(action)}};
        case INSERT_LOG_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, insertLogRequest: {...DEFAULT_FAILURE_PROPS(action)}};

        default:
            return state;
    }
}
