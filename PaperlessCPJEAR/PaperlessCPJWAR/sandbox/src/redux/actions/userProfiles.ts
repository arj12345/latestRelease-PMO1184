import {createActionTypes, genericRequest, Options, selectCachedDataOnceResolved, shouldReload} from "../common";
import {DispatchType, RootState} from "../store";
import {selectUserProfileRequest} from "../selectors";
import {GET_USER_PROFILE} from "../../constants/Urls";

export const USER_PROFILE_ACTION_TYPES = createActionTypes("USER_PROFILE_ACTION_TYPES");
export const getUserProfile = (userOptions: Options, badge: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectUserProfileRequest(getState(), badge);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(USER_PROFILE_ACTION_TYPES,
                                  options,
                    {method: "get", url: GET_USER_PROFILE(badge)},
                 {badge}));
        } else {
            return await selectCachedDataOnceResolved(cache);
        }
    }
};