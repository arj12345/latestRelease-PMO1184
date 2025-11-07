import { ExpiredCornerStoneState } from "../../model/internal/Validations";
import { GET_CORNERSTONE_EXPIRED_ACTION_TYPES } from "../actions";
import { NET_STATUS } from "../common";
import { DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS } from "./index";

interface ExpiredCornerStoneByBadgeState {
    [key: string]: ExpiredCornerStoneState
}

interface ExpiredCornerStoneStateS {
    expiredCornerstone: ExpiredCornerStoneByBadgeState
}

const defaultState: ExpiredCornerStoneStateS = {
    expiredCornerstone: {}
};

export default function validationsReducer(state: ExpiredCornerStoneStateS = defaultState, action: any) {
    const { badge } = action;
    switch (action.type) {
        case GET_CORNERSTONE_EXPIRED_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return { ...state, expiredCornerstone: { ...state.expiredCornerstone, [badge]: { ...DEFAULT_REQUEST_PROPS(action) } } };
        case GET_CORNERSTONE_EXPIRED_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return { ...state, expiredCornerstone: { ...state.expiredCornerstone, [badge]: { ...DEFAULT_SUCCESS_PROPS(action) } } };
        case GET_CORNERSTONE_EXPIRED_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return { ...state, expiredCornerstone: { ...state.expiredCornerstone, [badge]: { ...DEFAULT_FAILURE_PROPS(action) } } };
        default:
            return state;
    }
}