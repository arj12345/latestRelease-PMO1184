import { CancelTokenSource } from "axios";


export interface ReduxCache {
    isFetching : boolean
    error : string | null
    data: any
    lastUpdated?: Date | null
    axiosRequestPromise: Promise<any> | null
    didInvalidate?: boolean | undefined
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
export * from './pdf/Pdf';
export * from './errorCodes/errorCodes';
export * from './logs/logs';
export * from './vPartDetail/vPartDetail';
