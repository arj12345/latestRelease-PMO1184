import { ErsDetailsState } from "../../../model";
import { RootState } from "../../store";
export const selectErsDetails = (state: RootState, xref: string) => state.ers.ersDetails[xref];

export const selectErsDetailsBulk = (state: RootState, ids: string[]) =>{
    const ersList: ErsDetailsState[]= [];
    ids&&state&&ids.forEach(id =>{
        const cache = selectErsDetails(state, id)
        cache&&ersList.push(cache)
    })
    return ersList;
}