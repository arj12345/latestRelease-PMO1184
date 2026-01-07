import { RootState } from "../../store";

export const selectErrorCodeRequest = (state: RootState, errorId: string) => {
    return state.errorCodesReducer.errorCodeRequests[errorId];
};
