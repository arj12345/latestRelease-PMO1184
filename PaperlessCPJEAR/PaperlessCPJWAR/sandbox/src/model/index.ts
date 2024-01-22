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
export * from './user/preferences';
