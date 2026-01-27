import { GET_VPART_DETAIL_BY_CATALOG_NUMBER } from "../../../constants/Urls";
import { Options, createActionTypes, genericRequest, selectCachedDataOnceResolved, shouldReload } from "../../common";
import { selectVPartDetailRequest } from "../../selectors";
import { DispatchType, RootState } from "../../store";

export const GET_VPART_DETAIL_BY_CATALOG_NUMBER_ACTION_TYPES = createActionTypes('GET_VPART_DETAIL_BY_CATALOG_NUMBER_ACTION_TYPES');
export const getVPartDetailByCatalogNumber = (userOptions: Options, catalogNumber: string) => {
    return async (dispatch: DispatchType, getState: () => RootState) => {
        const options = userOptions;
        const cache = selectVPartDetailRequest(getState(), catalogNumber);
        const shouldExecute = shouldReload(cache, options);
        if (shouldExecute) {
            return dispatch(genericRequest(GET_VPART_DETAIL_BY_CATALOG_NUMBER_ACTION_TYPES,
                                           options,
                                           {method: 'get', url: GET_VPART_DETAIL_BY_CATALOG_NUMBER(catalogNumber)},
                                           {catalogNumber}));
        } else {
            return selectCachedDataOnceResolved(cache);
        }
    }
};
