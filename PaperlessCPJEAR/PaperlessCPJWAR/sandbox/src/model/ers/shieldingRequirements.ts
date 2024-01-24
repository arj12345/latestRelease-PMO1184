import { ReduxCache } from "../index"

interface Status {
    status: string,
    description: string
}

export interface LeadInstallRequirements {
    leadInstallReq: string,
    status: Status
}

export interface PolyInstallRequirements {
    polyInstallReq: string,
    status: Status
}

export interface RelatedShielding {
    relatedXref: string[],
    status: Status
}

export interface ConvertShieldingParameters {
    xref: string,
    revert: boolean
}

export interface LeadInstallRequirementsState extends Omit<ReduxCache, 'data'> {
    data: LeadInstallRequirements | null
}

export interface PolyInstallRequirementsState extends Omit<ReduxCache, 'data'> {
    data: PolyInstallRequirements | null
}

export interface RelatedShieldingState extends Omit<ReduxCache, 'data'> {
    data: RelatedShielding | null
}

export interface ConvertShieldingLeadState extends Omit<ReduxCache, 'data'> {
    data: any
}

export interface ConvertShieldingPolyState extends Omit<ReduxCache, 'data'> {
    data: any
}

