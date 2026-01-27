import { combineReducers } from 'redux';
import { ActionArgs } from '../common';
import myInfo from './myInfo';
import ers from './ers/ers';
import routingsReducer from './internal/routings';
import signaturesReducer from './internal/signatures';
import miscellaneousReducer from './internal/miscellaneous';
import pmiReducer from './pmi/pmi';
import preferences from './preferences';
import dialogsReducer from './dialogs/dialogs';
import permissions from './permissions';
import snackbarsReducer from "./snackbars/snackbars";
import userProfilesReducer from "./userProfiles";
import uiReducer from './ui/';
import {drawersReducer} from "./drawers";
import validationsReducer from './validations';
import errorCodesReducer from './errorCodes';
import logsReducer from './logs';
import vPartDetailReducer from './vPartDetail';

export default combineReducers({
    myInfo,
    ers,
    routingsReducer,
    signaturesReducer,
    miscellaneousReducer,
    pmiReducer,
    preferences,
    dialogsReducer,
    permissions,
    snackbarsReducer,
    userProfilesReducer,
    uiReducer,
    drawersReducer,
    validationsReducer,
    errorCodesReducer,
    logsReducer,
    vPartDetailReducer
});


export function DEFAULT_REQUEST_PROPS (action: ActionArgs) {return {isFetching: true, error: null, data: null, source: action.cancelTokenSource, axiosRequestPromise: action.axiosRequestPromise}};
export function DEFAULT_SUCCESS_PROPS (action: ActionArgs) {return {isFetching: false, source: null, didInvalidate: false, data: action.data || null, error: null, lastUpdated: action.receivedAt, axiosRequestPromise: null}};
export function DEFAULT_FAILURE_PROPS (action: ActionArgs) {return {isFetching: false, source: null, didInvalidate: false, data: null, error: action.error || "An error occurred.", lastUpdated: action.receivedAt, axiosRequestPromise:null}};
