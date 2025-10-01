import { ReduxCache } from ".."

export interface Status {
    status: string,
    description: string
}

export interface Result {
    xref: string,
    workOrder: string
}

export interface HullOrJointResult {
    xref: string,
    leadTrade: string,
    drawing: string,
    hull: string,
    jointNum: string,
    secondaryId: string,
    secondaryIdExt: string,
    ic1: string,
    ic2: string,
    nextJob: string,
    cpjStatus: string,
    swssStatus: string,
    part1: string,
    part2: string
}

export interface HullOrJointResults {
    result: HullOrJointResult[]
}

export interface OutputData {
    hull: string,
    joint: string,
    response: Result[]
}

export interface HullAndJointSearchResults {
    status: Status,
    outputdata: OutputData
}
// export interface SystemTypeAndLeadTradeSearchResults {
//     status: Status,
//     outputdata: OutputData
// }

export interface HullAndJointSearchResultsState extends Omit<ReduxCache, 'data'> {
    data: HullAndJointSearchResults | null
}

// export interface SystemTypeAndLeadTradeSearchResultsState extends Omit<ReduxCache, 'data'> {
//     data: SystemTypeAndLeadTradeSearchResults | null
// }

export interface SystemTypeAndLeadTradeSearchResult {
    xref: string,
    sequence: string,
    ship: string,
    drawing: string,
    joint: string,
    rev: string,
    workorder: string,
    nextjob: string,
    sys: string,
    lt: string,
    part1: string,
    part2: string,
    status: string,
    cpj_status: string
}

export interface SystemTypeAndLeadTradeSearchResults {
    totalResults: string,
    totalPages: string,
    xrefDataList: SystemTypeAndLeadTradeSearchResult[],
    isLoading: boolean
}

export interface HullOrJointSearchResultsState extends Omit<ReduxCache, 'data'> {
    data: HullOrJointResults | null
}

export interface SystemTypeAndLeadTradeSearchResultsState extends Omit<ReduxCache, 'data'> {
    data: SystemTypeAndLeadTradeSearchResults | null
}