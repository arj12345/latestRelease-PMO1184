import { ReduxCache } from "../index";

export interface ErrorCode {
    errorId: number;
    code: string;
    type: string;
    description: string;
    status: string;
    createdDate: string;
}

export interface ErrorCodeState extends ReduxCache {
    data: ErrorCode[] | null;
}
