import { ReduxCache } from "..";

export interface RoutingsSummary {
    xrefId: string,
    xrefSeq: string,
    processType: string,
    routingType: string,
    status: string,
    currentRouting: string,
    displayOrder: number,
    details: string,
    creationDate: string,
    hull: string,
    activated: string
}

type DisplayType = 'ATTACHMENT' | 'BOOLEAN' | 'BOOLEAN_SINGLE_ENTRY' | 'COLLECTION' | 'DISPLAY' | 'DROPDOWN' | 'DROPDOWN_ENTRY' | 'NUMBER' | 'TEXTFIELD';
type DisplayType2 = 'DATE' | 'DECIMAL' | 'INTEGER' | 'KICKONLY' | 'SIGN_PARTIAL_KICK' | null;
export interface RoutingTypeOqe {
    processType: string,
    routingType: string,
    oqe: string,
    additionalRequirements: string,
    oqeDetails: string,
    oqeDisplayname: string,
    oqeOrder: number,
    oqeRequired: string,
    oqeValidationRequired: string,
    displayType: DisplayType,
    displayType2: DisplayType2,
    dropdownList: string,
    condition: string,
    maxLength: number,
    value?:any
    hidden?:boolean
    relatedJointTitle?: string
}

export interface CurrentRoutingSummaryState extends Omit<ReduxCache, 'data'> {
    data: RoutingsSummary[] | null
}

export interface RoutingsSummaryState extends Omit<ReduxCache, 'data'> {
    data: RoutingsSummary[] | null
}

export interface GetOqeState extends Omit<ReduxCache, 'data'> {
    data: RoutingTypeOqe[] | null
}