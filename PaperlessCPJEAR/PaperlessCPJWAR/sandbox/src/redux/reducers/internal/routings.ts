import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "..";
import { CurrentRoutingSummaryState, GetOqeState, RoutingsSummaryState } from "../../../model";
import { GET_CPJ_ROUTINGS_ACTION_TYPES, GET_CURRENT_ROUTING_ACTION_TYPES, GET_OQE_ACTION_TYPES } from "../../actions/internal/routings";
import { NET_STATUS } from "../../common";

interface CurrentRoutingStateByXrefSeq {
    [key: string]: CurrentRoutingSummaryState
}

interface CPJRoutingsStateByXref {
    [key: string]: RoutingsSummaryState
}

interface GetOqeByRoutingPTState {
    [key: string]: GetOqeState
}

interface IDefaultState {
    currentRoutings: CurrentRoutingStateByXrefSeq,
    cpjRoutings: CPJRoutingsStateByXref,
    routingOqes: GetOqeByRoutingPTState
}

const defaultState: IDefaultState = {
    currentRoutings: {},
    cpjRoutings: {},
    routingOqes: {}
}

export default function routingsReducer(state: IDefaultState = defaultState, action: any): IDefaultState {
    const xrefSeqKey = `${action?.xref}_${action?.seq}`;
    const cpjKey = action?.seq? xrefSeqKey : action?.xref;
    const routingPTKey = `${action?.routing}_${action?.processType}`;

    switch(action.type) {
        case GET_CURRENT_ROUTING_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, currentRoutings: {...state.currentRoutings, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}}
        case GET_CURRENT_ROUTING_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, currentRoutings: {...state.currentRoutings, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}}
        case GET_CURRENT_ROUTING_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, currentRoutings: {...state.currentRoutings, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}}

        case GET_CPJ_ROUTINGS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, cpjRoutings: {...state.cpjRoutings, [cpjKey]: {...DEFAULT_REQUEST_PROPS(action)}}}
        case GET_CPJ_ROUTINGS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, cpjRoutings: {...state.cpjRoutings, [cpjKey]: {...DEFAULT_SUCCESS_PROPS(action)}}}
        case GET_CPJ_ROUTINGS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, cpjRoutings: {...state.cpjRoutings, [cpjKey]: {...DEFAULT_FAILURE_PROPS(action)}}}
            
        case GET_OQE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, routingOqes: {...state.routingOqes, [routingPTKey]: {...DEFAULT_REQUEST_PROPS(action)}}}
        case GET_OQE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, routingOqes: {...state.routingOqes, [routingPTKey]: {...DEFAULT_SUCCESS_PROPS(action)}}}
        case GET_OQE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, routingOqes: {...state.routingOqes, [routingPTKey]: {...DEFAULT_FAILURE_PROPS(action)}}}
            
        default:
            return state;
    }
}