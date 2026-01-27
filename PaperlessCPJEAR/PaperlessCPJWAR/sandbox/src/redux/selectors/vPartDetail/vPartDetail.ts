import { RootState } from "../../store";

export const selectVPartDetailRequest = (state: RootState, catalogNumber: string) => {
    return state.vPartDetailReducer.vPartDetailRequests[catalogNumber];
};

export const selectVPartDetail = (state: RootState, catalogNumber: string) => {
    return state.vPartDetailReducer.vPartDetailRequests[catalogNumber]?.data;
};
