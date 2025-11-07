import { RootState } from "../../store";

export const selectPendingSignatures = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.signaturesReducer.pendingSignatures[key];
}

export const selectCPJSignatures = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : xref;
    return state.signaturesReducer.cpjSignatures[key];
}

export const selectReworkSignatures = (state: RootState, xref: string, seq: string, processType: string) => {
    const key = `${xref}_${seq}_${processType}`;
    return state.signaturesReducer.reworkSignatures[key];
}

export const selectCutChitSignatures = (state: RootState, xref: string, seq: string, processType: string) => {
    const key = `${xref}_${seq}_${processType}`;
    return state.signaturesReducer.cutChitSignatures[key];
}

export const selectExecuteSignRequest = (state: RootState, jointNumber: string, hull: string) => {
    const key = `${jointNumber}_${hull}`;
    return state.signaturesReducer.executeSignRequests[key];
}

export const selectAdminUpdateReworkRequest = (state: RootState, seq: string, processType: string) => {
    const key = `${seq}_${processType}`;
    return state.signaturesReducer.adminUpdateReworkRequests[key];
}

export const selectGetNextStateWithConditionCheckRequest = (state: RootState, jointType: string, leadTrade: string, id?: number) => {
    const key = `${jointType}_${leadTrade}_${id || ''}`;
    return state.signaturesReducer.getNextStateWithConditionCheckRequests[key];
}

export const selectValidateMultipleSignersRequest = (state: RootState, xref: string, seq: string, processType: string, currentRouting: string, userBadge: string) => {
    const key = `${xref}_${seq}_${processType}_${currentRouting}_${userBadge}`;
    return state.signaturesReducer.validateMultipleSingersRequests[key];
}