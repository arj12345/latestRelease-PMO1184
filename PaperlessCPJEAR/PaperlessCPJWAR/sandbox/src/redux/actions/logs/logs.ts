import { GET_LOGS_BY_ERROR_CODE, INSERT_LOG } from "../../../constants/Urls";
import { Options, createActionTypes, genericRequest, selectCachedDataOnceResolved, shouldReload } from "../../common";
import { selectLogsByErrorCodeRequest } from "../../selectors";
import { DispatchType, RootState } from "../../store";
import { Log } from "../../../model/logs/logs";

export const GET_LOGS_BY_ERROR_CODE_ACTION_TYPES = createActionTypes('GET_LOGS_BY_ERROR_CODE_ACTION_TYPES');
export const getLogsByErrorCode = (userOptions: Options, errorCode: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectLogsByErrorCodeRequest(getState(), errorCode);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_LOGS_BY_ERROR_CODE_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_LOGS_BY_ERROR_CODE(errorCode)},
                                           {errorCode}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const INSERT_LOG_ACTION_TYPES = createActionTypes('INSERT_LOG_ACTION_TYPES');
export const insertLog = (userOptions: Options, log: Log) => {
    return async (dispatch: DispatchType) => {
        const {errorCode} = log;
        return dispatch(genericRequest(INSERT_LOG_ACTION_TYPES,
                                       userOptions,
                                       {method: "post", url: INSERT_LOG, data: log},
                                       {errorCode}));
    }
};
