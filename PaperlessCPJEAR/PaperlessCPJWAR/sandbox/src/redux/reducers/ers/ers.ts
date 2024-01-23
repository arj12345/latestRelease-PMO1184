import { NET_STATUS, ActionArgs} from '../../common';
import { ErsDetails, ErsDetailsState } from '../../../model';
import { GET_ERS_DETAILS_TYPES, BULK_ERS_INFO_ACTION_TYPES} from '../../actions';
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
    let newState: IDefaultState;
    switch (action.type) {
        case GET_ERS_DETAILS_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_REQUEST_PROPS(action)}}} 
        case GET_ERS_DETAILS_TYPES[NET_STATUS.SUCCESS_TYPE]:
            console.log(action,'action', {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_SUCCESS_PROPS(action)}}})
            return {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_SUCCESS_PROPS(action)}}} 
        case GET_ERS_DETAILS_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersDetails: {...state.ersDetails, [action?.xref]:{...DEFAULT_FAILURE_PROPS(action)}}} 

        case BULK_ERS_INFO_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            newState = {...state, ersDetails: {...state.ersDetails}};
            (action?.body as string[])?.forEach(record => {
                if(!record) return;
                newState.ersDetails[record] = {...newState.ersDetails[record], ...DEFAULT_REQUEST_PROPS(action)};
            });
            return newState;
        case BULK_ERS_INFO_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            newState = {...state, ersDetails: {...state.ersDetails}};
            (action?.body as string[])?.forEach(record => {
                const ersRecord = action.data && action.data.find((ers: ErsDetails) => ers.xref === record);
                if(!ersRecord) return;
                console.log(record, 'Traverse the response and find the data!');
                newState.ersDetails[record] = {...newState.ersDetails[record], ...DEFAULT_SUCCESS_PROPS(action), data: ersRecord};
            });
            return newState; 
        case BULK_ERS_INFO_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            newState = {...state, ersDetails: {...state.ersDetails}};
            (action?.body as string[])?.forEach(record => {
                if(!record) return;
                newState.ersDetails[record] = {...newState.ersDetails[record], ...DEFAULT_FAILURE_PROPS(action)};
            });
            return newState;
            
        default:
            return state;
    }
};
