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
        let sortedList = [...favoriteERS.sort((a, b) => {
            return new Date(a.dateCreated).getTime() - new Date(b.dateCreated).getTime();
        })];
        const index = sortedList.findIndex(ers=> ers.xref === xref);


        if(index === -1){
            if(favoriteErsSize === MAX_LIST_SIZE){
                sortedList[0] = {xref: xref, dateCreated: new Date()};
            }else{
                sortedList.push({xref: xref, dateCreated: new Date()})
            }

        }else{
            sortedList = sortedList.filter(ers=> ers.xref !== xref);
        }
        return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{favoritesErs:[...sortedList]}));
    }
}

export const updateRecentErslist = (userOptions: Options, xref: string ) => {
    return async (dispatch:DispatchType, getState:() => RootState) => {
        if(!xref) return reportAndReject(dispatch, 'Cannot update recent ers list without xref')
        const cache = selectPreferences(getState());
        const recentlyViewedErs = cache.data?.recentlyViewedErs || [];
        const recentlyViewedErsSize = recentlyViewedErs.length;
        const sortedList = [...recentlyViewedErs.sort((a, b) => {
            return new Date(a.dateCreated).getTime() - new Date(b.dateCreated).getTime();
        })];
        const index = sortedList.findIndex(ers=> ers.xref === xref);

        if(index === -1){
            if(recentlyViewedErsSize === MAX_LIST_SIZE){
                sortedList[0] = {xref: xref, dateCreated: new Date()}; //replace the oldest element in the array 
            }else{
                sortedList.push({xref: xref, dateCreated: new Date()}); 
            }
        }else{
            sortedList[index] = {...sortedList[index], dateCreated: new Date()}
        }
        return dispatch(updatePreferences({cancelTokenSource:userOptions.cancelTokenSource},{recentlyViewedErs:[...sortedList]}));
    }
}