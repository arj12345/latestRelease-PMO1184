import { NET_STATUS, ActionArgs} from '../common';
import { PermissionsState } from '../../model';
import { GET_PERMISSIONS_TYPES } from '../actions';
import {DEFAULT_SUCCESS_PROPS, DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS} from '../reducers';


interface PermissionsByProcessType {
    [key: string]: PermissionsState
} 


interface IDefaultState {
    permissionsByProcessType: PermissionsByProcessType
}
const defaultState : IDefaultState = {
    permissionsByProcessType: {}      
}

export default function permissions(state = defaultState, action: ActionArgs): IDefaultState  {
    switch (action.type) {

        case GET_PERMISSIONS_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, permissionsByProcessType: {...state.permissionsByProcessType, [action?.processType]:{...DEFAULT_REQUEST_PROPS(action)}}} 
        case GET_PERMISSIONS_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, permissionsByProcessType: {...state.permissionsByProcessType, [action?.processType]:{...DEFAULT_SUCCESS_PROPS(action)}}} 
        case GET_PERMISSIONS_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, permissionsByProcessType: {...state.permissionsByProcessType, [action?.processType]:{...DEFAULT_FAILURE_PROPS(action)}}} 
          
        default:
            return state;
    }
};
