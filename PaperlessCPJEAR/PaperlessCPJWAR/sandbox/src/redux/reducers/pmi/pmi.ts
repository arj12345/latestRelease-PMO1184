import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "..";
import { PmiViewsState, View } from "../../../model";
import { GET_PMI_VIEWS_ACTION_TYPES, GET_PMI_VIEW_IMAGE_ACTION_TYPES } from "../../actions";
import { NET_STATUS } from "../../common";

interface PmiViewsByXrefWOSpecificState {
    [key: string]: PmiViewsState
}

interface IDefaultState {
    pmiViewsRequests: PmiViewsByXrefWOSpecificState,
    views: View[]
}

const defaultState: IDefaultState = {
    pmiViewsRequests: {},
    views: []
}

export default function pmiReducer(state: IDefaultState = defaultState, action: any) {
    const pmiViewsRequestKey = `${action?.xref}_${action?.woSpecific}`;

    switch(action.type) {
        case GET_PMI_VIEWS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, pmiViewsRequests: {...state.pmiViewsRequests, [pmiViewsRequestKey]: {...DEFAULT_REQUEST_PROPS(action)}}}
        case GET_PMI_VIEWS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, pmiViewsRequests: {...state.pmiViewsRequests, [pmiViewsRequestKey]: {...DEFAULT_SUCCESS_PROPS(action)}}}
        case GET_PMI_VIEWS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, pmiViewsRequests: {...state.pmiViewsRequests, [pmiViewsRequestKey]: {...DEFAULT_FAILURE_PROPS(action)}}}

        case GET_PMI_VIEW_IMAGE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, views: [...state.views, action?.data]}      

        default:
            return state;
    }
}