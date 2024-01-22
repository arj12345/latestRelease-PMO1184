import { NET_STATUS, ActionArgs} from '../../common';
import { ErsDetailsState } from '../../../model';
import { GET_ERS_DETAILS_TYPES } from '../../actions';
import {DEFAULT_SUCCESS_PROPS, DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS} from '../../reducers';


interface ErsDetailsStateByXref {
    [key: string]: ErsDetailsState
} 

interface IDefaultState {
    ersDetails: ErsDetailsStateByXref
}

const defaultState : IDefaultState = {
    ersDetails:{
    }        
}

export default function ersReducer(state = defaultState, action: ActionArgs): IDefaultState  {
    switch (action.type) {
        case GET_ERS_DETAILS_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_REQUEST_PROPS(action)}}} 
        case GET_ERS_DETAILS_TYPES[NET_STATUS.SUCCESS_TYPE]:
            console.log(action,'action', {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_SUCCESS_PROPS(action)}}})
            return {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_SUCCESS_PROPS(action)}}} 
        case GET_ERS_DETAILS_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_FAILURE_PROPS(action)}}} 
            
        default:
            return state;
    }
};
