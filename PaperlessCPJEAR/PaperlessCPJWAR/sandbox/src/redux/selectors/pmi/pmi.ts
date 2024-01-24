import { View } from "../../../model";
import { RootState } from "../../store"

export const selectPmiViewsRequest = (state: RootState, xref: string, woSpecific: boolean) => {
    const key = `${xref}_${woSpecific}`;
    return state.pmiReducer.pmiViewsRequests[key];
}

export const selectPmiView = (state: RootState, viewName: string, owningModelId: string, owningModelRev: string) => {
    return state.pmiReducer.views.find((view: View) => {
        return view.viewName === viewName &&
               view.owningModelId === owningModelId &&
               view.owningModelRev === owningModelRev;
    });
}