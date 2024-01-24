import { ReduxCache, SimpleResponse } from "..";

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

export interface RoutingTypeOqe {
    processType: string,
    routingType: string,
    oqe: string,
    additionalRequirements: string,
    oqeDetails: string,
    oqeDisplayName: string,
    oqeOrder: number,
    oqeRequired: string,
    oqeValidationRequired: string,
    displayType: string,
    displayType2: string,
    dropdownList: string,
    condition: string,
    maxLength: number
}

export interface CurrentRoutingSummaryState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<RoutingsSummary> | null
}

export interface RoutingsSummaryState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<RoutingsSummary[]> | null
}

export interface GetOqeState extends Omit<ReduxCache, 'data'> {
    data: SimpleResponse<RoutingTypeOqe[]> | null
}