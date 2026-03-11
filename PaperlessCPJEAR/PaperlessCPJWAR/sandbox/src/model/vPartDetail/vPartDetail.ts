import { ReduxCache } from "../index";

export interface VPartDetail {
    objId: number;
    catalogNumber: string;
    smc: string;
}

export interface VPartDetailState extends ReduxCache {
    data: VPartDetail[] | null;
}
