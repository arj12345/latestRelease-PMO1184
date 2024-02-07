import {View, ViewKey} from "../../../model";
import {RootState} from "../../store"

export const selectPmiViewsRequest = (state: RootState, xref: string, woSpecific: boolean) => {
    const key = `${xref}_${woSpecific}`;
    return state.pmiReducer.pmiViewsRequests[key];
};

export const selectPmiView = (state: RootState, viewName: string, owningModelId: string, owningModelRev: string) => {
    return state.pmiReducer.views.find((view: View) => {
        return view.viewName === viewName &&
               view.owningModelId === owningModelId &&
               view.owningModelRev === owningModelRev;
    });
};

export const selectPmiViews = (state: RootState, viewKeys: ViewKey[]) => {
    return state.pmiReducer.views.filter((view: View) => {
        return viewKeys.findIndex((viewKey: ViewKey) => {
            return viewKey.viewName === view.viewName &&
                   viewKey.owningModelId === view.owningModelId &&
                   viewKey.owningModelRev === view.owningModelRev;
        }) !== -1;
    });
};

export const selectPmiViewImageRequest = (state: RootState, viewName: string, owningModelId: string, owningModelRev: string) => {
    const key = `${viewName}_${owningModelId}_${owningModelRev}`;
    return state.pmiReducer.pmiViewImageRequests[key];
};