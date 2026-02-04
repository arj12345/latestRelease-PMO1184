import { RootState } from "../../store";

export const selectErrorCodeRequest = (state: RootState, errorId: string) => {
    return state.errorCodesReducer.errorCodeRequests[errorId];
};


export const selectAllErrorCodesRequest = (state: RootState) => {
    return state.errorCodesReducer.allErrorCodesRequest;
};

export const selectAllErrorCodes = (state: RootState) => {
    return state.errorCodesReducer.allErrorCodesRequest?.data;
};