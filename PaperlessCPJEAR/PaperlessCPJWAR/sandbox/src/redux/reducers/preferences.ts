import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "."
import { DEFAULT_PREFERENCES } from "../../constants/Strings"
import { PreferencesState } from "../../model"
import { GET_PREFERENCES_ACTION_TYPES, POST_PREFERENCES_ACTION_TYPES } from "../actions"
import { ActionArgs, NET_STATUS } from "../common"




const defaultState : PreferencesState = {
    save:{ 
        isFetching: false,
        didInvalidate: false,
        error:null,
        lastUpdated:null,
        data: null,  
        axiosRequestPromise:null,
        source: null
       },
       prefs:{
        isFetching: false,
        didInvalidate: false,
        error:null,
        lastUpdated:null,
        data: DEFAULT_PREFERENCES, 
        axiosRequestPromise:null,
        source: null
       }
}

export default function preferences(state = defaultState, action: ActionArgs): PreferencesState  {
    switch (action.type) {
        case POST_PREFERENCES_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, save:{...DEFAULT_REQUEST_PROPS(action)}}
        case POST_PREFERENCES_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, save:{...DEFAULT_SUCCESS_PROPS(action), data: null}, prefs:{...DEFAULT_SUCCESS_PROPS(action)}}
        case POST_PREFERENCES_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, save:{...DEFAULT_FAILURE_PROPS(action)}}

        case GET_PREFERENCES_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, prefs:{...DEFAULT_REQUEST_PROPS(action)}}
        case GET_PREFERENCES_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, prefs:{...DEFAULT_SUCCESS_PROPS(action), data: action.data ? action.data: state.prefs.data}}
        case GET_PREFERENCES_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, prefs:{...DEFAULT_FAILURE_PROPS(action)}}
            
        default:
            return state;
    }
};
