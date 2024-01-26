import { CancelTokenSource } from "axios";


export interface ReduxCache {
    isFetching : Boolean
    error : string | null
    data: any
    lastUpdated?: Date | null
    axiosRequestPromise: Promise<any> | null
    didInvalidate?: Boolean | undefined
    source: CancelTokenSource | null
}

export * from './user/user';
export * from './ers/ersDetails';
export * from './ers/shieldingRequirements';
export * from './internal/SimpleResponse';
export * from './internal/Routings';
export * from './internal/Signatures';
export * from './pmi/Pmi';
export * from './user/preferences';
export * from './user/permissions';
