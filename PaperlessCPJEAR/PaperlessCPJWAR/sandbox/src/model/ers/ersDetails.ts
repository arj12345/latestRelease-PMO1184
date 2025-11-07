import { ReduxCache } from "../index";


export interface ErsDetails {
    xref: string
    sequence: string
    hull: string
    drawing: string
    rev: string
    jointNum: string
    Info: Info
    nextJob: string
    comments: DesktopComment[] | null
    routings: Routing[] | null
    weldProcs: WeldProc[] | null
    mechJoint: any
  }
  
  export interface Info {
    xref: string
    leadTrade: string
    order: string
    parentPart: string
    systemType: string
    quantity: string
    jointDesignation: string
    weldSpec: string
    secondaryId: string
    secondaryIdExt: string
    nqcnon: string
    subSafe: string
    dsssoc: string
    part1: string
    part2: string
    part3: string
    ic1: string
    ic2: string
    er1: string
    er2: string
    er3: string
    er4: string
    fr1: string
    fr2: string
    loc: string
    sheet: string
    zone: string
    fillet: string
    fillet2: string
    grindFlush: string
    vtroot: string
    vtfinal: string
    mtroot: string
    mtfinal: string
    mtdelay: string
    fiveXroot: string
    fiveXfinal: string
    ptroot: string
    ptfinal: string
    ut: string
    rt: string
    jsiRemarks1: string
    jsiRemarks2: string
    jsiRemarks3: string
    additionalReq: string
  }

  export interface ErsInfo extends Info{
    jointShipSection: string,
    satDate: string,
    eruLaunch: string,
    thickness1: string,
    matlType1: string,
    thickness2: string,
    matlType2: string,
    hullCode: string,
    nextJob: string,
    matlLevel1: string,
    matlLevel2: string,
    latestSeq: string,
    rtdeg: string,
    refitCount: string,
    repairCount: string,
    supportCount: string,
    cpjStatus: string,
    location: string,
    attr1: string,
    attr2: string,
    attr3: string,
    attr4: string,
    drawing: string,
    foremanCode: string,
    hull: string,
    jointNum: string,
    swssStatus: string,
    intermediate: string,
    rev: string,
    badge: string,
    date: string,
    name: string,
    soStatus: string,
    scrnNo: string,
    oqeData: string,
    mtNdt: string,
    ptNdt: string,
    rtNdt: string,
    utNdt: string,
    vtNdt: string,
    mtSideNdt: string,
    wpConsum: string,
    wpPos1: string,
    wpPos2: string,
    wpPos3: string,
    wpPos4: string,
    wpPos5: string,
    wpPos6: string,
    wpProc: string,
    wpRevision: string,
    wpTechSht: string,
    jointType: string,
    jointMicLevel: string,
    ufMatlType1: string,
    ufMatlType2: string,
    textAttr1: string,
    textAttr2: string,
    textAttr3: string,
    textAttr4: string,
    level: string,
    openStatus: string,
    jointRev: string,
    wad1: string,
    wad2: string
    appl1: string
    appl2: string
    keyEvent: string
    testForm: string
    testSection1: string
    testSection2: string
    testSection3: string
    sheath: string
    heatControl: string
    vtTaper: string
  }

  export interface SequenceErsInfo {
    xrefSequence: string,
    info?: ErsInfo | null
    isLoading: boolean
  }

  export interface SequenceErsDetails {
    xrefSequence: string,
    ersDetails?: ErsDetails | null
    isLoading: boolean
  }
  
  export interface DesktopComment {
    sequence: string
    comment: string
    date: string
    name: string
    badge: string
    dept: string
  }
  
  export interface Routing {
    screenNum: any
    operation: string
    status: string
    dateCompleted: string // No timestamp
    signatures: DesktopSignature[]
  }

  export interface DesktopSignature {
    sigStatus: string
    date: string
    name: string
    badge: string
    additionalInfo: string
    reasonForKick: string
    oqeFieldData: DesktopOqe[]
  }
  
  export interface DesktopOqe {
    labelName: string
    legacyName: string
    value: string
  }

  export interface WeldProc {
    wp_selected: string
    wp_prev_sel: string
    wp_tech_sht: string
    wp_revision: string
    wp_consum: string
    wp_proc: string
    wp_pos1: string
    wp_pos2: string
    wp_pos3: string
    wp_pos4: string
    wp_pos5: string
    wp_pos6: string
    sql_org_valu: string
  }

export interface ErsDetailsState extends Omit<ReduxCache, 'data'> {
  data: ErsDetails | null
}
 
export interface ErsInfoState extends Omit<ReduxCache, 'data'> {
  data: ErsInfo | null
} 
 
