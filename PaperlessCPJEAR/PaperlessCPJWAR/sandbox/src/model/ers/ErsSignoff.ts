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


interface OQEStructuralOption {
    oqeOption: string,
    textFieldLength: string | null
}
export interface OqeField {
    dropDown?: OQEStructuralOption[],
    labelName: string,
    legacyName: string,
    required: string,
    value: string,
    length: string,
    precision: string,
    radioButton?:OQEStructuralOption[],
    readOnly?:string,
    type: string,
    sequence: string,
    correctionFactor: string,
    roundValue: string
    secondaryValue?: string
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

export interface OqeFieldCPJ{
    labelName: string
    legacyName: string
    required: string
    value: string
    length: string
    sequence: string
}

export interface OqeFieldListCPJSignOff {
    oqeField: OqeFieldCPJ[]
}


export interface PostSignOffParameters {
    signoffOption: string,
    comment: string
}

export interface PostCpjSignOffParameters {
    signoffOption: string,
    comment: string,
    oqeFieldList: OqeFieldListCPJSignOff
}

export interface PostOtherSignOffParameters {
    signoffOption: string,
    comment: string,
    oqeFieldList: OqeFieldList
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