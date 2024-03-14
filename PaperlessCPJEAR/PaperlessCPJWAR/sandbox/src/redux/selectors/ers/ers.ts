import { ErsDetailsState } from "../../../model";
import { RootState } from "../../store";
export const selectErsDetails = (state: RootState, xref: string) => state.ers.ersDetails[xref];

export const selectCpjAssignments = (state: RootState, xref: string) => state.ers.cpjAssignments[xref];
export const selectErsInfo = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : `${xref}`;
    return state.ers.ersInfo[key];
};

export const selectErsLeadInstallRequirements = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : `${xref}`;
    return state.ers.ersLeadInstallRequirements[key];
};

export const selectErsPolyInstallRequirements = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : `${xref}`;
    return state.ers.ersPolyInstallRequirements[key];
};

export const selectErsRelatedShielding = (state: RootState, xref: string) => {
    return state.ers.ersRelatedShielding[xref];
};

export const selectConvertShieldingLeadRequest = (state: RootState, xref: string) => {
    return state.ers.convertShieldingLeadRequests[xref];
};

export const selectConvertShieldingPolyRequest = (state: RootState, xref: string) => {
    return state.ers.convertShieldingPolyRequests[xref];
};

export const selectHullAndJointSearchRequest = (state: RootState, hull: string, joint: string) => {
    const key = `${hull}_${joint}`;
    return state.ers.hullAndJointSearchRequests[key];
};

export const selectHullOrJointSearchRequest = (state: RootState, hull: string, joint: string) => {
    const key = `${hull}_${joint}`;
    return state.ers.hullOrJointSearchRequests[key];
};

export const selectPostLeadSignOffRequest = (state: RootState, xref: string) => {
    return state.ers.postLeadSignOffRequests[xref];
};

export const selectPostPolySignOffRequest = (state: RootState, xref: string) => {
    return state.ers.postPolySignOffRequests[xref];
};

export const selectPostCpjSignOffRequest = (state: RootState, xref: string) => {
    return state.ers.postCpjSignOffRequests[xref];
};

export const selectGetMyInfoOqeRequest = (state: RootState, xref: string) => {
    return state.ers.getMyInfoOqeRequests[xref];
};

export const selectErsSignOffRequest = (state: RootState, xref: string) => {
    return state.ers.ersSignOffRequests[xref];
};

export const selectAddCommentToErsRequest = (state: RootState, xref: string) => {
    return state.ers.addCommentToErsRequests[xref];
};

export const selectPqsUpdateRequest = (state: RootState, qualId: string) => {
    return state.ers.pqsUpdateRequests[qualId];
};

export const selectPostCpjRoutingRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.postCpjRoutingRequests[key];
};

export const selectPutCpjRoutingRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.putCpjRoutingRequests[key];
};

export const selectPrintCpjCardRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.printCpjCardRequests[key];
};

export const selectUpdateWelderQualRequest = (state: RootState) => {
    return state.ers.updateWelderQualRequest;
};

export const selectPostWeldProcedureRequest = (state: RootState, xref: string) => {
    return state.ers.postWeldProcedureRequests[xref];
};

export const selectPostWeldProcedureActionRequest = (state: RootState, xref: string, action: string) => {
    const key = `${xref}_${action}`;
    return state.ers.postWeldProcedureActionRequests[key];
};

export const selectGetWeldProcedureBySequenceRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.getWeldProcedureBySequenceRequests[key];
};

export const selectGetCpjMicRequest = (state: RootState, mic: string) => {
    return state.ers.getCpjMicRequests[mic];
};

export const selectValidateCpjPqsRequest = (state: RootState, badge: string, leadTrade: string) => {
    const key = `${badge}_${leadTrade}`;
    return state.ers.validateCpjPqsRequests[key];
};

export const selectUpdateCpjTestConsumable = (state: RootState, techSheet: string, rev: string) => {
    const key = `${techSheet}_${rev}`;
    return state.ers.updateCpjTestConsumableRequests[key];
};

export const selectErsDetailsBulk = (state: RootState, ids: string[]) =>{
    const ersList: ErsDetailsState[]= [];
    ids&&state&&ids.forEach(id =>{
        const cache = selectErsDetails(state, id);
        cache&&ersList.push(cache)
    });
    return ersList;
};