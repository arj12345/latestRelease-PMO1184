import { GET_ALL_CPJ_ROUTINGS_SUMMARY, GET_CURRENT_ROUTING, GET_OQE } from "../../../constants/Urls";
import { Options, createActionTypes, genericRequest, reportAndReject, selectCachedDataOnceResolved, shouldReload } from "../../common";
import { selectCpjRoutings, selectCurrentRouting, selectRoutingOqe } from "../../selectors";
import { DispatchType, RootState } from "../../store";

export const GET_CURRENT_ROUTING_ACTION_TYPES = createActionTypes('GET_CURRENT_ROUTING_ACTION_TYPES');
export const getCurrentRouting = (userOptions: Options, xref: string, seq: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        if (!xref || !seq) {
            return reportAndReject(dispatch, 'Unable to fetch current routing with unknown xref or unknown seq.');
        }
        const options = userOptions;
        const cache = selectCurrentRouting(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_CURRENT_ROUTING_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_CURRENT_ROUTING(xref, seq)},
                                           {xref, seq}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_CPJ_ROUTINGS_ACTION_TYPES = createActionTypes('GET_CPJ_ROUTINGS_ACTION_TYPES');
export const getCPJRoutings = (userOptions: Options, xref: string, seq?: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        if (!xref) {
            return reportAndReject(dispatch, 'Unable to fetch CPJ Routings with unknown xref.');
        }
        const options = userOptions;
        const cache = selectCpjRoutings(getState(), xref, seq);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_CPJ_ROUTINGS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_ALL_CPJ_ROUTINGS_SUMMARY(xref, seq)},
                                           {xref, seq}))
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_OQE_ACTION_TYPES = createActionTypes('GET_OQE_ACTION_TYPES');
export const getOqe = (userOptions: Options, routing: string, processType: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectRoutingOqe(getState(), routing, processType);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_OQE_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_OQE(processType, routing)},
                                           {routing, processType}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}