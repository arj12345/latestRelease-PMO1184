import { RootState } from "../../store";

export const selectCurrentRouting = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.routingsReducer.currentRoutings[key];
}

export const selectCpjRoutings = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : xref;
    return state.routingsReducer.cpjRoutings[key];
}

export const selectRoutingOqe = (state: RootState, routing: string, processType: string) => {
    const key = `${routing}_${processType}`;
    return state.routingsReducer.routingOqes[key];
}