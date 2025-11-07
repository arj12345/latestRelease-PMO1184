import { ReduxCache } from ".."
import { Status } from "./ErsSearch"

export interface AddCommentToErsParameters {
  sequence: string,
  comment: string,
  date: string,
  name: string,
  badge: string,
  dept: string
}

export interface AddCommentToErsCpjParameters {
  id: {
    xrefId: string,
    xrefSeq: string,
  },
  badge: string,
  comments: string,
  department: string,
  username: string
}

export interface PqsUpdateParameters {
  leadTrade: string,
  badge: string,
  qualId: string,
  position: string,
  type: string
}

export interface PostCpjRoutingParameters {
  xref: string,
  seq: string,
  cpj_status?: string,
  next_job: string
}

export interface CpjRouting {
  operation: string,
  status: string,
  reason_for_kick?: string
}

export interface PutCpjRoutingParameters {
  xref: string,
  seq: string,
  dialog_work_order?: string,
  event_code: string,
  cause_code: string,
  reason_code: string,
  reason_and_cause: string,
  change_reason: string,
  routing: CpjRouting[]
}

export interface PutCutChitParameters {
  xref: string,
  seq: string,
  event_code: string,
  cause_code: string,
  reason_code: string,
  reason_and_cause: string,
  change_reason: string,
  routing: CpjRouting[]
}

export interface PostCutChitParameters {
  xref: string,
  seq: string,
  cpj_status: string,
  next_job: string
}

export interface DeprogressParameters {
  xref: string,
  seq: string,
  event_code: "AU" | "CC" | "AE",
  cause_code: string,
  reason_code: string,
  reason_and_cause: string,
  change_reason: string,
  routing: CpjRouting[]
}

//action: "A"   //A action will do All or everything. equivalent of a ERS PrintCPJ card action?
// action: "W"  //W action will ONLY update weld procedures
// action: "R"  //R action input does NOT update weld procedures.  It will return a report? 
export interface PrintCpjCardParameters {
  xref: string,
  seq: string,
  action: 'A' | 'W' | 'R'
}

export interface WelderQualInput {
  welderbadge: string,
  weldtechniquesheet: string,
  weldrevision: string,
  ship: string,
  joint: string
}

export interface WelderQualParameters {
  weldqualinputlist: WelderQualInput[]
}

export interface WeldProcedure {
  wp_selected: string,
  wp_prev_sel: string,
  wp_tech_sht: string,
  wp_revision: string,
  wp_consum: string,
  wp_proc: string,
  wp_pos1: string,
  wp_pos2: string,
  wp_pos3: string,
  wp_pos4: string,
  wp_pos5: string,
  wp_pos6: string,
  sql_org_valu: string
}

export interface PostWeldProcedureParameters {
  wp_selected: string,
  wp_prev_sel: string,
  wp_tech_sht: string,
  wp_revision: string,
  wp_consum: string,
  wp_proc: string,
  wp_pos1: string,
  wp_pos2: string,
  wp_pos3: string,
  wp_pos4: string,
  wp_pos5: string,
  wp_pos6: string
}

export interface Qaulification {
  qualid: string,
  attribute: string,
  position?: string
}

export interface ValidateCpjPqsParameters {
  badge: string,
  leadtrade: string,
  qualidlist: Qaulification[]
}

export interface UpdateCpjTestConsumableParameters {
  weldtechsheet: string,
  weldrev: string
}

export interface WeldProcedureResults {
  xref: string,
  sequence: string,
  hull: string,
  drawing: string,
  jointNum: string,
  weldProcedure: WeldProcedure[]
}

export interface SequenceWeldProcedure {
  xrefSequence: string,
  weldProcedures?: WeldProcedureResults | null,
  isLoading: boolean
}

export interface MicData {
  materialdesign: string,
  nounname: string,
  mqsid: string,
  specification: string,
  remarks: string,
  partNumber: string,
  holdStatus: string
}

export interface PartNoun {
  part: string,
  noun: string
}

export interface NNData {
  ship: string,
  part: string
  lineNoRs: string,
  partRs: string,
  partnounlist: PartNoun[]
}

export interface CpjMic {
  status: Status,
  materialnamedata: MicData | null
}

export interface MakeFromNN {
  status: Status,
  nounnamedata: NNData | null
}

export interface CpjAssignmentResponse {
  status: Status,
  assignments: CpjAssignment[] | null
}

export interface CpjAssignment {
  assignmentId: string
  person: string
  heatNumberUsed: any
  wireBoxNumber: any
  issueStatus: string
  issueLocation: string
  shipNumber: string
  jointId: string
  workOrder: string
  xref: string
  xrefSeq: string
  heatNumber1: string
  heatNumber2: string
  heatNumber3: string
  heatNumber4: string
  createDate: string
  modifyDate: string
  planDateS: string
  planDateE: string
}

export interface P1FillerType {
  FillerMic: string,
  FillerMatType: string,
  FillerMatSize: string,
  FillerRmrNum: string,
  FillerNotRecordedMQS: string,
  Counter: number
}
export interface P2FillerType {
  FillerMic: string,
  FillerMatType: string,
  FillerMatSize: string,
  FillerRmrNum?: string,
  FillerNotRecordedMQS?: string,
  Counter: number,
}

export type CollectionType = P1FillerType | P2FillerType

export interface MapCollection {
  [key: string]: CollectionType;
}

export interface CpjAssignmentState extends Omit<ReduxCache, 'data'> {
  data: CpjAssignmentResponse | null
}

export interface AddCommentToErsState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface PqsUpdateState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface PostCpjRoutingState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface PutCpjRoutingState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface PrintCpjCardState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface UpdateCpjWelderQualState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface PostWeldProcedureState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface PostWeldProcedureActionState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface GetWeldProcedureBySequenceState extends Omit<ReduxCache, 'data'> {
  data: WeldProcedureResults | null
}

export interface GetCpjMicState extends Omit<ReduxCache, 'data'> {
  data: CpjMic | null
}

export interface GetMakeFromNNState extends Omit<ReduxCache, 'data'> {
  data: MakeFromNN | null
}

export interface ValidateCpjPqsState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface UpdateCpjTestConsumableState extends Omit<ReduxCache, 'data'> {
  data: any
}

export interface DeprogressState extends Omit<ReduxCache, 'data'> {
  data: any
}
export interface TemperaturesState extends Omit<ReduxCache, 'data'> {
  data: any
}