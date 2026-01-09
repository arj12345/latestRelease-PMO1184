import { GET_ERROR_CODE, GET_ALL_ERROR_CODES } from "../../../constants/Urls";
import { Options, createActionTypes, genericRequest, selectCachedDataOnceResolved, shouldReload } from "../../common";
import { selectErrorCodeRequest, selectAllErrorCodesRequest } from "../../selectors";
import { DispatchType, RootState } from "../../store";

export const GET_ERROR_CODE_ACTION_TYPES = createActionTypes('GET_ERROR_CODE_ACTION_TYPES');
export const getErrorCode = (userOptions: Options, errorId: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectErrorCodeRequest(getState(), errorId);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ERROR_CODE_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_ERROR_CODE(errorId)},
                                           {errorId}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};

export const GET_ALL_ERROR_CODES_ACTION_TYPES = createActionTypes('GET_ALL_ERROR_CODES_ACTION_TYPES');
export const getAllErrorCodes = (userOptions: Options) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectAllErrorCodesRequest(getState());
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_ALL_ERROR_CODES_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_ALL_ERROR_CODES}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};
