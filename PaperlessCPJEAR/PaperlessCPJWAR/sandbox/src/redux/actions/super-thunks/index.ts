import { Options, reportAndReject } from "../../common";
import { selectPreferences } from "../../selectors";
import { DispatchType, RootState } from "../../store";
import { updatePreferences } from "../preferences";

const MAX_LIST_SIZE = 25;
export const updateFavoriteErslist = (userOptions: Options, xref: string ) => {
    return async (dispatch:DispatchType, getState:() => RootState) => {
        if(!xref) return reportAndReject(dispatch, 'Cannot update favorites list without xref')
        const cache = selectPreferences(getState());
        const favoriteERS = cache.data?.favoritesErs || [];
        const favoriteErsSize = favoriteERS.length;
        const index = favoriteERS.findIndex(ers=> ers.xref === xref);
        const newErsList = [...favoriteERS];

        if(index === -1){
            if(favoriteErsSize === MAX_LIST_SIZE){
                newErsList[MAX_LIST_SIZE-1] = {xref: xref, dateCreated: new Date()};
            }else{
                newErsList.push({xref: xref, dateCreated: new Date()})
            }
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{favoritesErs:[...newErsList]}));

        }else{
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{favoritesErs:favoriteERS.filter(ers=> ers.xref !== xref)}))
        }
    }
}

export const updateRecentErslist = (userOptions: Options, xref: string ) => {
    return async (dispatch:DispatchType, getState:() => RootState) => {
        if(!xref) return reportAndReject(dispatch, 'Cannot update recent ers list without xref')
        const cache = selectPreferences(getState());
        const recentlyViewedErs = cache.data?.recentlyViewedErs || [];
        const recentlyViewedErsSize = recentlyViewedErs.length;
        const index = recentlyViewedErs.findIndex(ers=> ers.xref === xref);
        const newErsList = [...recentlyViewedErs.sort((a, b) => {
            return new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
        })];

        if(index === -1){
            if(recentlyViewedErsSize === MAX_LIST_SIZE){
                newErsList[MAX_LIST_SIZE-1] = {xref: xref, dateCreated: new Date()};
            }else{
                newErsList.push({xref: xref, dateCreated: new Date()})
            }
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{recentlyViewedErs:[...newErsList]}))
        }else{
            recentlyViewedErs[index] = {...recentlyViewedErs[index], dateCreated: new Date()}
           return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{recentlyViewedErs: recentlyViewedErs}))
        }
    }
}