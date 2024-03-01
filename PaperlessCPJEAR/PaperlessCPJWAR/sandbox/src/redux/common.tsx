import axios from '../utils/axiosInstance';
import { AxiosAdapter, AxiosRequestConfig, CancelTokenSource } from 'axios';
import {enqueueSnackbar} from './actions';
import Parser from 'fast-xml-parser';
import React from 'react';
import Alert from '@mui/material/Alert';
import { DispatchType, RootState } from './store';

const defaultOptions = {
    arrayMode: true
}

export const parseXml = (data: any, options?: Parser.J2xOptions) => {
    return Parser.parse(data, options||defaultOptions);
}

export interface ReduxCache {
    isFetching : Boolean
    error : string | null
    data: any
    lastUpdated?: Date | null
    axiosRequestPromise: Promise<any> | null
    didInvalidate?: Boolean | undefined
    source: CancelTokenSource | null
}



export enum NET_STATUS {
    REQUEST_TYPE = 'request',
    SUCCESS_TYPE = 'success',
    FAILURE_TYPE = 'failure'
}

export function createActionTypes (actionBase: string) {
    const ACTION_TYPES_IN_USE : {[key:string]:number} = {};
    enum NET_STATUS_LOCAL {
        REQUEST_TYPE = 'request',
        SUCCESS_TYPE = 'success',
        FAILURE_TYPE = 'failure'
    }

    if(!actionBase) throw Error('Action base type must be provided to generate types.');
    let typeName = actionBase.trim().toUpperCase();
    while(typeName.includes(' ')){typeName=typeName.replace(' ', '_')};
    if(ACTION_TYPES_IN_USE[typeName]){
        throw new Error('Cannot reuse action type names! This will cause runtime errors in redux.');
    }
    ACTION_TYPES_IN_USE[typeName] = Date.now();
    return {
        [NET_STATUS_LOCAL.REQUEST_TYPE]: `${typeName}_REQUEST`,
        [NET_STATUS_LOCAL.SUCCESS_TYPE]: `${typeName}_SUCCESS`,
        [NET_STATUS_LOCAL.FAILURE_TYPE]: `${typeName}_FAILURE`
    }
}

export interface ActionArgs extends ReduxCache {
    url: string | undefined
    body: object
    data: any
    params: object
    cancelTokenSource: CancelTokenSource
    type: string
    receivedAt: Date | null
    error: string | null
    [key:string]: any
    
}

export interface ActionTypes {
    request: string
    success: string
    failure: string
}

export interface Options {
    cancelTokenSource: CancelTokenSource | null
    onSuccess?: Function | null
    onError?: Function | null
    suppressSnackbar?: Boolean | undefined | null
    suppressedErrorCodes?: Array<number> | undefined | null
    ignoreData?: Boolean 
    forceRefresh?: Boolean 
}

export const createAction = (type: string, args: object) => {
    return {...args, type, receivedAt: new Date()}
};
/*
    Here is the grand list of axios user options we are currently supporting at the time of this commit;
    forceRefresh: - In the wrappers themselves
        This will cause the cached data to be ignored and the data to be reloaded. This will not cancel outstanding requests due to backwards compatibility issues.
    cancelTokenSource:
        The axios cancel token source that should be used to generate the token for the thunk.
    onSuccess:
        The callback invoked once the response is received successfully. It is supplied with the full axios response object.
    onError: 
        The callback invoked once the request completes with an error condition. It is supplied with the full axios error object.
    suppressSnackbar:
        Flag to disable all snackbar generation within the thunk.
    suppressedErrorCodes:
        Array of http status codes that will cause errors with those codes to suppress snackbar generation.
*/
// Bear in mind that actionTypes is expected to conform to the following structure
// {
//     [REQUEST_TYPE]: `...`,
//     [SUCCESS_TYPE]: `...`,
//     [FAILURE_TYPE]: `...`
// }
// Where the constants are those declared above.
export const genericRequest = (actionTypes: ActionTypes, options: Options, requestConfig: AxiosRequestConfig, passThroughArgs?: ActionArgs | object) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const transformResponse = axios.defaults.transformResponse  as [];
        if(!actionTypes || !actionTypes[NET_STATUS.REQUEST_TYPE]|| !actionTypes[NET_STATUS.SUCCESS_TYPE]|| !actionTypes[NET_STATUS.FAILURE_TYPE]) return reportAndReject(dispatch, 'Action Types do no include requisite keys!!!!');
        if(requestConfig&&requestConfig.transformResponse&&!Array.isArray(requestConfig.transformResponse)){requestConfig.transformResponse = [requestConfig.transformResponse, ...transformResponse]};
        const cancelTokenSource = (options&&options.cancelTokenSource)||axios.CancelToken.source();
        let axiosPromise = axios({...requestConfig, cancelToken: cancelTokenSource.token, withCredentials:true})
        .then(response => {
            options&&options.onSuccess&&options.onSuccess(response);
            const responseData = (response.data&&response.data.data)||response.data;
            dispatch(createAction(actionTypes[NET_STATUS.SUCCESS_TYPE], {...passThroughArgs, url: requestConfig.url, params: requestConfig.params, body: requestConfig.data, data: responseData}))
            return responseData;
        })
        dispatch(createAction(actionTypes[NET_STATUS.REQUEST_TYPE], {...passThroughArgs, url: requestConfig.url, params: requestConfig.params, body: requestConfig.data, cancelTokenSource: cancelTokenSource, axiosRequestPromise: axiosPromise}));
        return axiosPromise
        .catch(error => {
            if(axios.isCancel(error)){
                console.log(`Cancelled Request: ${requestConfig.method} ${requestConfig.url} ${requestConfig.params?JSON.stringify(requestConfig.params):''}`);
                dispatch(createAction(actionTypes[NET_STATUS.SUCCESS_TYPE], {...passThroughArgs, url: requestConfig.url, params: requestConfig.params, body: requestConfig.data, data: null}));
                return null;
            }
            if(error.toJSON){
               console.error(error.toJSON());
            }else{
                console.error(error);
                console.error('Config:', requestConfig);
            }
            const errorMessage = (error.response&&error.response.data&&error.response.data.message)||(error.response&&error.response.data&&error.response.data.length < 200&&error.response.data)||error.message;
            dispatch(createAction(actionTypes[NET_STATUS.FAILURE_TYPE], {...passThroughArgs, url: requestConfig.url, params: requestConfig.params, body: requestConfig.data, error: errorMessage}));
            options&&options.onError&&options.onError(error);
            if(!options||(!options.suppressSnackbar)){
                const errorCode = error&&error.response&&error.response.status;
                // Check that the error code was not passed a suppression arg, otherwise we want to restore the promise chain with null
                if(!options || !options.suppressedErrorCodes || (errorCode&&!options.suppressedErrorCodes.includes(errorCode))){
                    dispatch(enqueueSnackbar({message:errorMessage||'Network request failed!',options:{variant:'error', content:( key: string | number, message: string) : any => <Alert severity={'error'}>{message}</Alert>}}));
                }else{
                    return null;
                }
            }
            throw error;
        })
    }
}

export const genericChunkedRequest = (actionTypes: ActionTypes, options: Options, requestConfig: AxiosRequestConfig, dataChunks: any[][], passThroughArgs: ActionArgs | object) => {
    return (dispatch: DispatchType, getState: () => RootState) => {
        if(!dataChunks || !dataChunks.length) return Promise.reject('Cannot execute chunked request without data chunks.');
        return Promise.all(dataChunks.map(chunk => dispatch(genericRequest(actionTypes, options, {...requestConfig, data: chunk}, passThroughArgs))))
        .then(chunkArray => {
            // We want to recombine the response chunks to facilitate downstream promise chaining
            const responseData: any[] = [];
            chunkArray&&chunkArray.length&&chunkArray.forEach(chunk => {
                chunk&&chunk.length&&chunk.forEach((responseDataItem : any) => responseData.push(responseDataItem));
            })
            return responseData;
        })
    }
}

export const asSingularResponse = (promise: Promise<any>) => promise.then(responseData => responseData[0]);

export const selectCachedDataOnceResolved = async (reduxCache: ReduxCache | null | undefined) => reduxCache&&((!reduxCache.isFetching&&reduxCache.data)||(reduxCache.isFetching&&reduxCache.axiosRequestPromise&&(await reduxCache.axiosRequestPromise)));

export const SUPPRESSED_CONFIG = {suppressSnackbar: true, onSuccess: null, onError: null};
export const suppressFeedback = (userOptions: Options) => {return {...userOptions, suppressSnackbar: true, onSuccess: null, onError: null}};
export const suppressCallbacks = (userOptions: Options) => {return {...userOptions, onSuccess: null, onError: null}};
export const suppressSnackbars = (userOptions: Options) => {return {...userOptions, suppressSnackbar: true}};

export const executeOption = (option: string, options: Options, obj: any) => {
    try{
        (options as any)?.[option]?.(obj);
    }catch(e){
        console.error(`Error thrown during thunk execution of ${option} callback`);
        console.error(e);
    }
}

export const reportAndReject = (dispatch: any, reason: string) => {
    console.warn(reason);
    // dispatch(enqueueSnackbar({message: reason, options: {variant: 'error'}}));
    return Promise.reject(reason);
}

export const shouldReload = (cache: ReduxCache | null | undefined, options: Options ) => {
    const data = options?.ignoreData? true: cache?.data
    return !cache || (!cache.isFetching&&(options.forceRefresh || !data || cache.didInvalidate));
}

export const reportErrors = (error: object|any, responsesByCode: {[key: number]:string}) => {
    if(!error || !error?.response || !error?.response?.status) throw error;
    const keys = responsesByCode&&Object.keys(responsesByCode);
    for(let k of keys){
        if(k&&(responsesByCode as any)[k]&&k===error?.response?.status)throw new Error((responsesByCode as any)[k]);
    }
    throw error;
}

export const reportEDTErrors = (error: object) => {
    reportErrors(error, {
        401: 'Electronic Desktop refused your request due to an authentication failure!',
        403: 'Electronic Desktop rejected your request as unauthorized! Retrying may resolve this problem.',
        500: 'Electronic Desktop reported an internal error while processing your request!',
    });
}


// Support response data drilling -> convert xml to json then return "json.value1.value2..."
const extractPathSegments = (pathString: string) => {
    return pathString&&pathString.includes('.')?pathString.split('.'):[pathString];
}

export const extractFromJson = (path: string, defaultValue: any) => (json: any, headers: any) => {
    try{
        let result = json;
        try{
            result = JSON.parse(json)
        }catch(e){
        }
        const segments = extractPathSegments(path);
        for(let segment of segments){
            (segment!==null&&segment!==undefined)&&(result = result[segment]);
            if(!result)break;
        }
        return (result===null||result===undefined)&&(defaultValue!==undefined)?defaultValue:result;
    }catch(e){
        console.warn('Failure extracting data path from response.', path, json);
        return json;
    }
}
export const extractFromXML = (path: string, defaultValue: any) => (xml: any, headers: any) => extractFromJson(path, defaultValue)(parseXml(xml), headers);

// The status map shall be a map of the http status codes that were rejected which should be tested using the isSuccess callback for a real success.
// successStatusMap represents the collection of error codes and validation functions applied to the reported error responses which should be tested for success.
// Each status code shall include an object to which validation and defaulting is specified. 
// - isSuccess (Optional) will be used for increased specificity between delineations of various errors. ex. 500 - Internal Server Error vs 500 - No Records Found...
// - data: The data value to inject into the successful netcode response that is generated when a supplied error code mapping is executed
// adapter: jankServiceAdapter({
//     [statusCode]: {     // 200 || 500 || 404...
//         actualCode: 200 || 500,
//         extractValue: "Constant" || (httpResponse) => ..., // httpResponse === error || response
//         isCase: (httpResponse) => true||false // httpResponse === error || response
//     }
// }

interface StatusMap {
    [key: number]: {
        actualCode: number
        extractValue: any
        isCase: Function
    }
}

type AxiosAdapterConfig = AxiosAdapter | AxiosAdapter;

export const jankServiceAdapter = (statusMap: StatusMap) : AxiosAdapterConfig => {
    return (config: any) => {
        return new Promise((resolve, reject) => {
            // Go make the actual request pulling this adapter function
            // - This allows us to bypass the need to invoke axios core "settle" by offloading it to the internal call
            // - Once we have the request settled, we then need to detect the horrible crap that the service kicks back and resolve/reject appropriately 
            axios({...config, adapter: null, transformResponse: null})
            .then(res => {
                const code = res?.status;
                let validCase = code&&statusMap&&statusMap[code];
                let response = {...res};
                if(response&&(typeof response.data === 'string')){
                    try{
                        response.data = JSON.parse(res.data);
                    }catch(e){
                        console.error('Failed to parse response data string', response.data);
                    };
                }
                
                try{
                    validCase = code&&statusMap&&statusMap[code]&&(statusMap[code].isCase?statusMap[code].isCase(response):true);
                }catch(e){
                    console.error(e);
                }
                if(validCase){
                    let value = 'An error occurred.';
                    try{
                        value = (typeof statusMap?.[code]?.extractValue === "function")?statusMap?.[code]?.extractValue(response):statusMap[code]?.extractValue;
                    }catch(e){
                        console.error(e);
                    }
                    if(statusMap[code].actualCode&&statusMap[code].actualCode>=200&&statusMap[code].actualCode<400){
                        resolve({
                            ...response,
                            status: statusMap[code].actualCode || 200,
                            statusText: '',
                            data: value
                        })
                    }else{
                        reject({
                            config: response.config,
                            status: statusMap[code].actualCode || 500,
                            statusText: null,
                            message: value,
                        });
                    }
                }else{
                    resolve(response);
                }
            })
            .catch(error => {
                const code = error&&error.response&&error.response.status;
                let validCase = code&&statusMap&&statusMap[code];
                try{
                    validCase = code&&statusMap&&statusMap[code]&&(statusMap[code].isCase?statusMap[code].isCase(error):true);
                }catch(e){
                    console.error(e);
                }
                if(validCase){
                    let value = null;
                    try{
                        value = typeof statusMap[code].extractValue === 'function'?statusMap[code].extractValue(error):statusMap[code].extractValue;
                    }catch(e){
                        console.error(e);
                    }
                    if(statusMap[code].actualCode&&statusMap[code].actualCode>=400){
                        reject({
                            ...error,
                            status: statusMap[code].actualCode || error.status,
                            statusText: null,
                            message: value
                        })
                    }
                    resolve({
                        config: error.config,
                        headers: config.headers,
                        status: statusMap[code].actualCode || 200,
                        statusText: '',
                        data: value
                    });
                }else{
                    reject(error);
                }
            })
        });
    }
}
