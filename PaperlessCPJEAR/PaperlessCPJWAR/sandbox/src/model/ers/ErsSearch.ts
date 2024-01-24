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
    outputData: OutputData
}

export interface HullAndJointSearchResultsState extends Omit<ReduxCache, 'data'> {
    data: HullAndJointSearchResults | null
}

export interface HullOrJointSearchResultsState extends Omit<ReduxCache, 'data'> {
    data: HullOrJointResults | null
}