import { createActionTypes, Options, shouldReload, genericRequest, selectCachedDataOnceResolved} from "../common";
import { DispatchType, RootState } from "../store";
import { selectPermissions } from "../selectors";
import { GET_PERMISSIONS } from "../../constants/Urls";

export const GET_PERMISSIONS_TYPES = createActionTypes('GET_PERMISSIONS_TYPES');
export const getPermissions = (userOptions: Options, processType: string) => {
    return async (dispatch:DispatchType, getState:() => RootState) => {
        const options = userOptions;
        const cache = selectPermissions(getState(), processType);
        const shouldExecute = shouldReload(cache, options);
        if(shouldExecute){
            return dispatch(genericRequest(GET_PERMISSIONS_TYPES, options, {method: 'get', url: GET_PERMISSIONS(processType)}, {processType})); 
        }else{
            return await selectCachedDataOnceResolved(cache);
        }
    }
}
