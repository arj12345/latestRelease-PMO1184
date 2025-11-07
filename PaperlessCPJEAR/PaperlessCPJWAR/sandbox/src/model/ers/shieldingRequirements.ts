import { ReduxCache } from "../index"

interface Status {
    status: string,
    description: string
}

export interface SequenceLeadInstallRequirementsData {
    xrefSequence: string,
    bayData?: LeadInstallRequirements | null,
    isLoading: boolean
}

export interface LeadRequirements {
    exclusionInspPanelSide: string,
    panelNum: string,
    side1DetailNum: string,
    castLeadThickness: string,
    side1Jsi: string,
    side2DetailNum: string,
    side2Jsi: string,
    side3DetailNum: string,
    side3Jsi: string,
    side4DetailNum: string,
    side4Jsi: string,
    side5DetailNum: string,
    side5Jsi: string,
    side6DetailNum: string,
    teAlloyLeadThickness: string,
    quantity: string,
    changeDoc: string,
    side6Jsi: string,
    lastModUser: string,
    lastModDate: string,
    comment: string,
    remarks: string
}

export interface LeadInstallRequirements {
    leadInstallReq: LeadRequirements,
    status: Status
}

export interface SequencePolyInstallRequirementsData {
    xrefSequence: string,
    bayData?: PolyInstallRequirements | null,
    isLoading: boolean
}

export interface PolyRequirements {
    designSpace1: string,
    minNeutronShieldThickness1: string,
    washerLayers1: string,
    designSpace2: string,
    minNeutronShieldThickness2: string,
    washerLayers2: string,
    designSpace3: string,
    minNeutronShieldThickness3: string,
    washerLayers3: string,
    installMethod: string,
    ppcCode: string,
    remarks: string,
    bayStatus: string
}

export interface PolyInstallRequirements {
    polyInstallReq: PolyRequirements,
    status: Status
}

export interface RelatedXref {
    secId: string
    xref: string
    seq: string
    joint:string
    level:string
    secIdExt:string
    status:string
}

export interface RelatedShielding {
    relatedXref: RelatedXref[],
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

