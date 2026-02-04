import { ReduxCache } from "../index";

export interface ErrorCode {
    errorId: number;
    code: string;
    type: string;
    description: string;
    createdDate: string;
    status: string;
    category: string;
    processType: string;
    priority: string;
    notes: string;
}

export interface ErrorCodeState extends ReduxCache {
    data: ErrorCode[] | null;
}
