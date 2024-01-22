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
    comments: Comment[] | null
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
  
  export interface Comment {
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
    dateCompleted: any
    signatures: any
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
 
 
