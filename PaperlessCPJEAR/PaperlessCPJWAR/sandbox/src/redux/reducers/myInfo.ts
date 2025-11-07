import { NET_STATUS, ActionArgs} from '../common';
import { UserState } from '../../model';
import { MY_INFO_ACTION_TYPES } from '../actions';
import {DEFAULT_SUCCESS_PROPS, DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS} from '../reducers';



const defaultState : UserState = {
        isFetching: false,
        didInvalidate: false,
        error:null,
        lastUpdated:null,
        data: null,  
        axiosRequestPromise:null,
        source: null       
}

export default function myInfo(state = defaultState, action: ActionArgs): UserState  {
    switch (action.type) {
        case MY_INFO_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ...DEFAULT_REQUEST_PROPS(action)}
        case MY_INFO_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, ...DEFAULT_SUCCESS_PROPS(action)}
        case MY_INFO_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ...DEFAULT_FAILURE_PROPS(action)}
            
        default:
            return state;
    }
};
