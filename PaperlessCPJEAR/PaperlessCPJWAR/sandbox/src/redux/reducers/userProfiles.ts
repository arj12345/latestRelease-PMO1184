import {UserProfileState} from "../../model";
import {USER_PROFILE_ACTION_TYPES} from "../actions";
import {NET_STATUS} from "../common";
import {DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS, DEFAULT_SUCCESS_PROPS} from "./index";

interface UserProfileByBadgeState {
    [key: string]: UserProfileState
}

interface UserProfilesState {
    userProfiles: UserProfileByBadgeState
}

const defaultState: UserProfilesState = {
    userProfiles: {}
};

export default function userProfilesReducer(state: UserProfilesState = defaultState, action: any) {
    const {badge} = action;

    switch(action.type) {
        case USER_PROFILE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, userProfiles: {...state.userProfiles, [badge]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case USER_PROFILE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, userProfiles: {...state.userProfiles, [badge]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case USER_PROFILE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, userProfiles: {...state.userProfiles, [badge]: {...DEFAULT_FAILURE_PROPS(action)}}};
        default:
            return state;
    }
}