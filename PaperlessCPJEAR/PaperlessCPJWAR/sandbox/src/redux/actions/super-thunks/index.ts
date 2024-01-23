import { Options, reportAndReject } from "../../common";
import { selectPreferences } from "../../selectors";
import { RootState } from "../../store";
import { updatePreferences } from "../preferences";


export const updateFavoriteErslist = (userOptions: Options, xref: string ) => {
    return async (dispatch:any, getState:() => RootState) => {
        if(!xref) return reportAndReject(dispatch, 'Cannot update favorites list without xref')
        const cache = selectPreferences(getState());
        const favoriteERS = cache.data?.favoritesErs || [];
        const index = favoriteERS.findIndex(ers=> ers.xref === xref);

        if(index === -1){
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{favoritesErs:[...favoriteERS, {xref: xref, dateCreated: new Date()}]}))
        }else{
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{favoritesErs:favoriteERS.filter(ers=> ers.xref !== xref)}))
        }
    }
}

export const updateRecentErslist = (userOptions: Options, xref: string ) => {
    return async (dispatch:any, getState:() => RootState) => {
        if(!xref) return reportAndReject(dispatch, 'Cannot update recent ers list without xref')
        const cache = selectPreferences(getState());
        const recentlyViewedErs = cache.data?.recentlyViewedErs || [];
        const index = recentlyViewedErs.findIndex(ers=> ers.xref === xref);
        
        if(index === -1){
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{recentlyViewedErs:[...recentlyViewedErs, {xref: xref, dateCreated: new Date()}]}))
        }else{
            recentlyViewedErs[index] = {...recentlyViewedErs[index], dateCreated: new Date()}
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{recentlyViewedErs: recentlyViewedErs}))
        }
    }
}