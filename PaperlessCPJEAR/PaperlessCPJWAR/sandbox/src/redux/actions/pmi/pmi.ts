import { GET_PMI_VIEWS, GET_PMI_VIEW_IMAGE } from "../../../constants/Urls";
import { Options, createActionTypes, genericRequest, selectCachedDataOnceResolved, shouldReload } from "../../common";
import { selectPmiView, selectPmiViewsRequest } from "../../selectors";
import { DispatchType, RootState } from "../../store";

export const GET_PMI_VIEWS_ACTION_TYPES = createActionTypes('GET_PMI_VIEWS_ACTION_TYPES');
export const getPmiViews = (userOptions: Options, xref: string, woSpecific: boolean) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectPmiViewsRequest(getState(), xref, woSpecific);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_PMI_VIEWS_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_PMI_VIEWS(xref, woSpecific)},
                                           {xref, woSpecific}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
}

export const GET_PMI_VIEW_IMAGE_ACTION_TYPES = createActionTypes('GET_PMI_VIEW_IMAGE_ACTION_TYPES');
export const getPmiViewImage = (userOptions: Options, viewName: string, owningModelId: string, owningModelRev: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectPmiView(getState(), viewName, owningModelId, owningModelRev);
        if (!cache) {
            return dispatch(genericRequest(GET_PMI_VIEW_IMAGE_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_PMI_VIEW_IMAGE(viewName, owningModelId, owningModelRev)}));
        } else {
            return cache
        }
    }
}

