import { DispatchType, RootState } from "../store";
import { MOBILE_ERS_PREFERENCES } from "../../constants/Urls";
import { Options, createActionTypes, genericRequest, reportAndReject, selectCachedDataOnceResolved, shouldReload } from "../common";
import { selectPreferences, selectSavingPreferences } from "../selectors";
import { Preferences } from "../../model";
import {DEFAULT_PREFERENCES} from "../../constants/Defaults";

export const GET_PREFERENCES_ACTION_TYPES = createActionTypes('get preferences');
export const getPreferences = (userOptions: Options) => {
    return async (dispatch:DispatchType, getState:() => RootState) => {
        const options = {...userOptions, forceRefresh:true};
        const cache = selectPreferences(getState());
        const shouldExecute = shouldReload(cache, options);
        if(shouldExecute){
            //TODO: REMOVE, DONT PUSH
            //return dispatch(genericRequest(GET_PREFERENCES_ACTION_TYPES, options, {method: 'get', url: MOBILE_ERS_PREFERENCES}));
        }else{
            return await selectCachedDataOnceResolved(cache);
        }
    }
}

export const POST_PREFERENCES_ACTION_TYPES = createActionTypes('POST_PREFERENCES_ACTION_TYPES');
export const updatePreferences = (userOptions: Options, prefs: Preferences) => {
    return async (dispatch:DispatchType, getState:() => RootState) => {
        if(!prefs) return reportAndReject(dispatch, 'Cannot save unspesified Miscellaneous Task')
        const options = {...userOptions, ignoreData: true};
        const cache = selectPreferences(getState());
        const newData = {...cache.data, ...prefs};
        //TODO: REMOVE, DONT PUSH
        //return dispatch(genericRequest(POST_PREFERENCES_ACTION_TYPES, options, {method: 'post', url: MOBILE_ERS_PREFERENCES, data: newData}));
    }
}

export const resetPreferences = (userOptions: Options) => {
    return async (dispatch:DispatchType, getState:() => RootState) => {
        const options = {...userOptions, ignoreData: true};
        const cache = selectSavingPreferences(getState());
        const shouldExecute = shouldReload(cache, options);
        if(shouldExecute){
            return dispatch(genericRequest(POST_PREFERENCES_ACTION_TYPES, options, {method: 'post', url: MOBILE_ERS_PREFERENCES, data: DEFAULT_PREFERENCES})); 
        }else{
            return await selectCachedDataOnceResolved(cache);
        }
    }
}