import { ReduxCache } from ".."

export interface OqePayload {
    labelName: string,
    legacyName: string,
    required: string,
    value: string,
    length: number,
    sequence: string
}

export interface ErsSignoffResponse {
    status: string,
    responseMsg: string
}

export interface OqeField {
    labelName: string,
    legacyName: string,
    required: string,
    value: string,
    length: number,
    precision: number,
    type: string,
    sequence: string,
    correctionFactor: string,
    roundValue: string
}

export interface OqeFieldShortened {
    labelName: string,
    legacyName: string,
    required: string,
    value: string,
    length: string,
    sequence: string,
}

export interface OqeFieldList {
    oqeField: OqeField[]
}

export interface PostSignOffParameters {
    signOffOption: string,
    comment: string
}

export interface PostCpjSignOffParameters {
    signOffOption: string,
    comment: string,
    oqeFieldList: OqeFieldShortened[]
}

export interface GetMyInfoOqeState extends Omit<ReduxCache, 'data'> {
    data: OqeFieldList | null
}

export interface ErsSignoffState extends Omit<ReduxCache, 'data'> {
    data: ErsSignoffResponse | null
}

export interface PostLeadSignOffState extends Omit<ReduxCache, 'data'> {
    data: any
}

export interface PostPolySignOffState extends Omit<ReduxCache, 'data'> {
    data: any
}

export interface PostCpjSignOffState extends Omit<ReduxCache, 'data'> {
    data: any
}