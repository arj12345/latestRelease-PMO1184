import { createActionTypes, Options, shouldReload, genericRequest, selectCachedDataOnceResolved } from "../common";
import { DispatchType, RootState } from "../store";
import { selectCornerStoneExpired } from "../selectors";
import { GET_CORNERSTONE_EXPIRED } from "../../constants/Urls";

export const GET_CORNERSTONE_EXPIRED_ACTION_TYPES = createActionTypes('GET_CORNERSTONE_EXPIRED_ACTION_TYPES');
export const getCornerStoneExpired = (userOptions: Options, badge: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectCornerStoneExpired(getState(), badge);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            // return dispatch(genericRequest(GET_CORNERSTONE_EXPIRED_ACTION_TYPES, options, { method: 'get', url: GET_CORNERSTONE_EXPIRED("225103") }, //-- Expired example  E166280 Basic Pipefitter - QP Certification  
            // return dispatch(genericRequest(GET_CORNERSTONE_EXPIRED_ACTION_TYPES, options, { method: 'get', url: GET_CORNERSTONE_EXPIRED("131406") }, //-- Expired example A000657 - Nuclear Piping Training - QP
            // return dispatch(genericRequest(GET_CORNERSTONE_EXPIRED_ACTION_TYPES, options, { method: 'get', url: GET_CORNERSTONE_EXPIRED("225305") }, //-- Expired example A000798 - PIPEFITTER NUCLEAR (NTT)
            return dispatch(genericRequest(GET_CORNERSTONE_EXPIRED_ACTION_TYPES, options, { method: 'get', url: GET_CORNERSTONE_EXPIRED(badge) },
                { badge }));
        } else {
            return await selectCachedDataOnceResolved(cache);
        }
    }
}
