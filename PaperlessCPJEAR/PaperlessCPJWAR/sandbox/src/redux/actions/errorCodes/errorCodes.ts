import { GET_ERROR_CODE } from "../../../constants/Urls";
import { Options, createActionTypes, genericRequest, selectCachedDataOnceResolved, shouldReload } from "../../common";
import { selectErrorCodeRequest } from "../../selectors";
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
