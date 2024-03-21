import { RootState } from "../store"

export const selectCornerStoneExpired = (state: RootState, badge: string) => {
    return state.validationsReducer.expiredCornerstone[badge];
};
