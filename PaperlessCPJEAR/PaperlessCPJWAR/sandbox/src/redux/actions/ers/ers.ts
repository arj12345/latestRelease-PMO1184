import {genericRequest, selectCachedDataOnceResolved, reportAndReject, shouldReload, createActionTypes, Options, extractFromJson, genericChunkedRequest } from '../../common';
import { DispatchType, RootState } from "../../store";
import { GET_ERS_DETAILS, GET_ERS_DETAILS_BULK} from '../../../constants/Urls';
 import { selectErsDetails } from '../../selectors';
import chunk from '../../../utils/chunk';
import { ErsDetails, ErsDetailsState } from '../../../model';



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



interface ErsDetailsStateWithXref  {
    cache: ErsDetailsState,
    xref: string
}

export const BULK_ERS_INFO_ACTION_TYPES = createActionTypes('GET_ERS_DETAILS_BULK_TYPES');
export const getERSDetailsBulk = (userOptions: Options, xrefs: string[]) => {
    return async (dispatch: DispatchType, getState: ()=>RootState) : Promise<any> => {
        // Data integrity check
        if(!xrefs||!xrefs.length)return reportAndReject(dispatch, 'Cannot pull unspecified ers records!');
        // Cache check
        const state = getState();
        const xrefsToFetch: string[] = [], cached : ErsDetails[]= [], pending: ErsDetailsStateWithXref [] = [];
        xrefs.forEach(xref => {
            const cache = selectErsDetails(state, xref);
            if(shouldReload(cache, userOptions)){
                xref&&xrefsToFetch.push(xref);
            }else if(cache.isFetching){
                pending.push({cache, xref});
            }else{
                cache.data&&cached.push(cache.data);
            }
        });
        for(let wrapper of pending){
            const resolvedData = await selectCachedDataOnceResolved(wrapper.cache) as ErsDetails[] ;
            const data = resolvedData&&resolvedData.find(ers => ers&&ers.xref===wrapper.xref);
            data&&cached.push(data);
        }
        if(xrefsToFetch&&xrefsToFetch.length){
            const chunks = chunk(xrefsToFetch, 100);
            const requestConfig = {
                method: 'put',
                url: GET_ERS_DETAILS_BULK,
                data: chunks,
                transformResponse: extractFromJson("ERSSO", [])
            };
            return dispatch(genericChunkedRequest(BULK_ERS_INFO_ACTION_TYPES, userOptions, requestConfig, chunks, {xrefs:xrefsToFetch}))
                .then((responseData: ErsDetails[]) => ([...cached, ...responseData]));
        }else{
            return Promise.resolve(cached);
        }
    }
}
