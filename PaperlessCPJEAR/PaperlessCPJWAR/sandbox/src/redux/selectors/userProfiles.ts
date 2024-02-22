import {RootState} from "../store";
import {UserProfileState} from "../../model";

export const selectUserProfileRequest = (state: RootState, badge: string) => {
    return state.userProfilesReducer.userProfiles[badge];
};

export const selectUserProfileRequests = (state: RootState, badges: string[]) => {
    let userProfileRequests: UserProfileState[] = [];

    badges.forEach((badge: string) => {
       const userProfileRequest: UserProfileState | undefined = selectUserProfileRequest(state, badge);
       if (userProfileRequest) {
           userProfileRequests.push(userProfileRequest);
       }
    });

    return userProfileRequests;
};