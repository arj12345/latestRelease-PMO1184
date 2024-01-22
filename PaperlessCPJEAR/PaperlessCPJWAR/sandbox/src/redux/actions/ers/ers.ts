import {genericRequest, selectCachedDataOnceResolved, reportAndReject, shouldReload, createActionTypes, Options } from '../../common';
import { RootState } from "../../store";
import { GET_ERS_DETAILS } from '../../../constants/Urls';
 import { selectErsDetails } from '../../selectors';




export const GET_ERS_DETAILS_TYPES = createActionTypes('GET_ERS_DETAILS_TYPES');
export const getERSDetails = (userOptions: Options, xref: string) => {
    return async (dispatch:any, getState:() => RootState) => {
        if(!xref) return reportAndReject(dispatch, 'Unable to fetch LDAP Owl User Info Search for unknown criteria');
        const options = userOptions;
        const cache = selectErsDetails(getState(), xref);
        const shouldExecute = shouldReload(cache, options);
        if(shouldExecute){
            return dispatch(genericRequest(GET_ERS_DETAILS_TYPES, userOptions, {method: 'get', url: GET_ERS_DETAILS(xref)}, {xref}))
        }else{
            return await selectCachedDataOnceResolved(cache);
        }
    }   
}
