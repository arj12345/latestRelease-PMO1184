import { RootState } from "../../store";

export const selectLogsByErrorCodeRequest = (state: RootState, errorCode: string) => {
    return state.logsReducer.logsByErrorCodeRequests[errorCode];
};

export const selectLogsByErrorCode = (state: RootState, errorCode: string) => {
    return state.logsReducer.logsByErrorCodeRequests[errorCode]?.data;
};

export const selectInsertLogRequest = (state: RootState) => {
    return state.logsReducer.insertLogRequest;
};
