import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "..";
import { VPartDetailState } from "../../../model";
import { GET_VPART_DETAIL_BY_CATALOG_NUMBER_ACTION_TYPES } from "../../actions";
import { NET_STATUS } from "../../common";

interface VPartDetailByCatalogNumberState {
    [key: string]: VPartDetailState
}

interface IDefaultState {
    vPartDetailRequests: VPartDetailByCatalogNumberState
}

const defaultState: IDefaultState = {
    vPartDetailRequests: {}
};

export default function vPartDetailReducer(state: IDefaultState = defaultState, action: any) {
    const catalogNumberKey = action?.catalogNumber;

    switch(action.type) {
        case GET_VPART_DETAIL_BY_CATALOG_NUMBER_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, vPartDetailRequests: {...state.vPartDetailRequests, [catalogNumberKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_VPART_DETAIL_BY_CATALOG_NUMBER_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, vPartDetailRequests: {...state.vPartDetailRequests, [catalogNumberKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_VPART_DETAIL_BY_CATALOG_NUMBER_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, vPartDetailRequests: {...state.vPartDetailRequests, [catalogNumberKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        default:
            return state;
    }
}
