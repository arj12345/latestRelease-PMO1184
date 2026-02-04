import { ReduxCache } from "../index";

export interface Log {
    logId?: number;
    logTime?: string;
    xrefId?: string;
    xrefSeq?: string;
    processType?: string;
    username?: string;
    badge?: string;
    type?: string;
    errorCode: string;
    description?: string;
    comments?: string;
    priority?: string;
    notes?: string;
}

export interface LogState extends ReduxCache {
    data: Log[] | null;
}
