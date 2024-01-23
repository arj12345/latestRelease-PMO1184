import { combineReducers } from 'redux';
import { ActionArgs } from '../common';
import myInfo from './myInfo';
import ers from './ers/ers';
import preferences from './preferences';

export default combineReducers({
    myInfo,
    ers,
    preferences
});


export const DEFAULT_REQUEST_PROPS = (action: ActionArgs) => {return {isFetching: true, error: null, data: null, source: action.cancelTokenSource, axiosRequestPromise: action.axiosRequestPromise}};
export const DEFAULT_SUCCESS_PROPS = (action: ActionArgs) => {return {isFetching: false, source: null, didInvalidate: false, data: action.data || null, error: null, lastUpdated: action.receivedAt, axiosRequestPromise: null}};
export const DEFAULT_FAILURE_PROPS = (action: ActionArgs) => {return {isFetching: false, source: null, didInvalidate: false, data: null, error: action.error || "An error occurred.", lastUpdated: action.receivedAt, axiosRequestPromise:null}};
