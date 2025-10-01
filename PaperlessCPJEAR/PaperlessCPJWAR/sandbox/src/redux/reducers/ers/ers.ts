import { NET_STATUS, ActionArgs} from '../../common';
import { ConvertShieldingLeadState, ConvertShieldingPolyState, ErsDetailsState, ErsInfoState, LeadInstallRequirementsState, PolyInstallRequirementsState, RelatedShieldingState, ErsDetails } from '../../../model';
import {
    ADD_COMMENT_TO_ERS_ACTION_TYPES,
    CONVERT_SHIELDING_LEAD_ACTION_TYPES,
    CONVERT_SHIELDING_POLY_ACTION_TYPES,
    GET_CPJ_MIC_ACTION_TYPES,
    GET_MAKE_FROM_NN_ACTION_TYPES,
    GET_ERS_BY_HULL_AND_JOINT_ACTION_TYPES,
    GET_ERS_DETAILS_TYPES,
    GET_ERS_INFO_TYPES,
    GET_ERS_RELATED_SHIELDING_TYPES,
    GET_ERS_SEARCH_HULL_OR_JOINT_ACTION_TYPES,
    GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE_ACTION_TYPE,
    GET_ERS_SHIELDING_LEAD_REQ_TYPES,
    GET_ERS_SHIELDING_POLY_REQ_TYPES,
    GET_MY_INFO_OQE_ACTION_TYPES,
    GET_WELD_PROCEDURE_BY_SEQUENCE_ACTION_TYPES,
    POST_CPJ_ROUTING_ACTION_TYPES,
    POST_CPJ_SIGN_OFF_ACTION_TYPES,
    POST_ERS_SIGNATURE_SIGN_OFF_ACTION_TYPES,
    POST_LEAD_SIGN_OFF_ACTION_TYPES,
    POST_POLY_SIGN_OFF_ACTION_TYPES,
    POST_WELD_PROCEDURE_ACTION_ACTION_TYPES,
    POST_WELD_PROCEDURE_ACTION_TYPES,
    PQS_UPDATE_ACTION_TYPES,
    PRINT_CPJ_CARD_ACTION_TYPES,
    PUT_CPJ_ROUTING_ACTION_TYPES,
    UPDATE_CPJ_TEST_CONSUMABLE_ACTION_TYPES,
    UPDATE_CPJ_WELDER_QUAL_ACTION_TYPES,
    VALIDATE_CPJ_PQS_ACTION_TYPES,
    BULK_ERS_INFO_ACTION_TYPES,
    GET_CPJ_ASSIGNMENTS_TYPES,
    DEPROGRESS_ACTION_TYPES,
    GET_CPJ_TEMPERATURES_TYPES,
    GET_ERS_XREF_SEARCH_HULL_SYSTEMTYPE_ACTION_TYPE,
    // GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE_ACTION_TYPES
} from '../../actions';
import {DEFAULT_SUCCESS_PROPS, DEFAULT_FAILURE_PROPS, DEFAULT_REQUEST_PROPS} from '../index';
import { HullAndJointSearchResultsState, HullOrJointSearchResultsState, SystemTypeAndLeadTradeSearchResults, SystemTypeAndLeadTradeSearchResultsState } from '../../../model/ers/ErsSearch';
import { ErsSignoffState, GetMyInfoOqeState, PostCpjSignOffState, PostLeadSignOffState, PostPolySignOffState } from '../../../model/ers/ErsSignoff';
import {
    AddCommentToErsState,
    CpjAssignmentState,
    DeprogressState,
    GetCpjMicState, GetMakeFromNNState,
    GetWeldProcedureBySequenceState,
    PostCpjRoutingState,
    PostWeldProcedureActionState,
    PostWeldProcedureState,
    PqsUpdateState,
    PrintCpjCardState,
    PutCpjRoutingState,
    TemperaturesState,
    UpdateCpjTestConsumableState,
    UpdateCpjWelderQualState,
    ValidateCpjPqsState
} from '../../../model/ers/Ers';
import { GET_CPJ_TEMPERATURES } from '../../../constants/Urls';
import {cleanDesktopData} from "../../../utils/desktopDataCleaner";


interface CpjAssignmentStateByXrefHullJoint {
    [key: string]: CpjAssignmentState
} 

interface ErsDetailsStateByXref {
    [key: string]: ErsDetailsState
} 


interface ErsInfoStateByXrefSeq {
    [key: string]: ErsInfoState
}

interface ErsLeadInstallRequirementsStateByXrefSeq {
    [key: string]: LeadInstallRequirementsState
}

interface ErsPolyInstallRequirementsStateByXrefSeq {
    [key: string]: PolyInstallRequirementsState
}

interface ErsRelatedShieldingStateByXref {
    [key: string]: RelatedShieldingState
}

interface ConvertShieldingLeadStateByXref {
    [key: string]: ConvertShieldingLeadState
}

interface ConvertShieldingPolyStateByXref {
    [key: string]: ConvertShieldingPolyState
}

interface HullAndJointSearchResultsStateByHullJoint {
    [key: string]: HullAndJointSearchResultsState
}

interface SystemTypeAndLeadTradeSearchResultsStateBySystemTypeLeadTrade {
    [key: string]: SystemTypeAndLeadTradeSearchResultsState
}

interface HullOrJointSearchResultsStateByHullJoint {
    [key: string]: HullOrJointSearchResultsState
}

interface XrefsSearchResultsStateByHullSystemTypeLeadTrade {
    [key: string]: SystemTypeAndLeadTradeSearchResultsState
}

interface PostLeadSignOffStateByXref {
    [key: string]: PostLeadSignOffState
}

interface PostPolySignOffStateByXref {
    [key: string]: PostPolySignOffState 
}

interface PostCpjSignOffStateByXref {
    [key: string]: PostCpjSignOffState
}

interface GetMyInfoOqeStateByXref {
    [key: string]: GetMyInfoOqeState
}

interface ErsSignOffStateByXref {
    [key: string]: ErsSignoffState 
}

interface AddCommentToErsStateByXref {
    [key: string]: AddCommentToErsState
}

interface PqsUpdateStateByQualId {
    [key: string]: PqsUpdateState
}

interface PostCpjRoutingStateByXrefSeq {
    [key: string]: PostCpjRoutingState
}

interface PutCpjRoutingStateByXrefSeq {
    [key: string]: PutCpjRoutingState
}

interface PrintCpjCardStateByXrefSeq {
    [key: string]: PrintCpjCardState
}

interface PostWeldProcedureStateByXref {
    [key: string]: PostWeldProcedureState
}

interface PostWeldProcedureActionStateByXrefAction {
    [key: string]: PostWeldProcedureActionState
}

interface GetWeldProcedureBySequenceStateByXrefSeq {
    [key: string]: GetWeldProcedureBySequenceState
}

interface GetCpjMicStateByMic {
    [key: string]: GetCpjMicState
}

interface GetMakeFromNNStateByHull {
    [key: string]: GetMakeFromNNState
}

interface ValidateCpjPqsStateByBadgeLT {
    [key: string]: ValidateCpjPqsState
}

interface UpdateCpjTestConsumableStateByTSRev {
    [key: string]: UpdateCpjTestConsumableState
}

interface DeprogressStateByXrefSeq {
    [key: string]: DeprogressState
}

interface TemperatureStateByTechSheetThickness2 {
    [key: string]: TemperaturesState
}

interface IDefaultState {
    ersDetails: ErsDetailsStateByXref,
    ersInfo: ErsInfoStateByXrefSeq,
    ersLeadInstallRequirements: ErsLeadInstallRequirementsStateByXrefSeq,
    ersPolyInstallRequirements: ErsPolyInstallRequirementsStateByXrefSeq,
    ersRelatedShielding: ErsRelatedShieldingStateByXref,
    convertShieldingLeadRequests: ConvertShieldingLeadStateByXref,
    convertShieldingPolyRequests: ConvertShieldingPolyStateByXref,
    hullAndJointSearchRequests: HullAndJointSearchResultsStateByHullJoint,
    systemTypeAndLeadTradeSearchRequests: SystemTypeAndLeadTradeSearchResultsStateBySystemTypeLeadTrade,
    hullOrJointSearchRequests: HullOrJointSearchResultsStateByHullJoint,
    hullOrSystemTypeOrLeadTradeSearchRequests: XrefsSearchResultsStateByHullSystemTypeLeadTrade,
    postLeadSignOffRequests: PostLeadSignOffStateByXref,
    postPolySignOffRequests: PostPolySignOffStateByXref,
    postCpjSignOffRequests: PostCpjSignOffStateByXref,
    getMyInfoOqeRequests: GetMyInfoOqeStateByXref,
    ersSignOffRequests: ErsSignOffStateByXref,
    addCommentToErsRequests: AddCommentToErsStateByXref,
    pqsUpdateRequests: PqsUpdateStateByQualId,
    postCpjRoutingRequests: PostCpjRoutingStateByXrefSeq,
    putCpjRoutingRequests: PutCpjRoutingStateByXrefSeq,
    printCpjCardRequests: PrintCpjCardStateByXrefSeq,
    updateWelderQualRequest: UpdateCpjWelderQualState | null,
    postWeldProcedureRequests: PostWeldProcedureStateByXref,
    postWeldProcedureActionRequests: PostWeldProcedureActionStateByXrefAction,
    getWeldProcedureBySequenceRequests: GetWeldProcedureBySequenceStateByXrefSeq,
    getCpjMicRequests: GetCpjMicStateByMic,
    getMakeFromNNRequests: GetMakeFromNNStateByHull,
    validateCpjPqsRequests: ValidateCpjPqsStateByBadgeLT,
    updateCpjTestConsumableRequests: UpdateCpjTestConsumableStateByTSRev,
    cpjAssignments: CpjAssignmentStateByXrefHullJoint,
    deprogressRequests: DeprogressStateByXrefSeq,
    temperatureRequests: TemperatureStateByTechSheetThickness2
}

const defaultState : IDefaultState = {
    ersDetails: {},
    ersInfo: {},
    ersLeadInstallRequirements: {},
    ersPolyInstallRequirements: {},
    ersRelatedShielding: {},
    convertShieldingLeadRequests: {},
    convertShieldingPolyRequests: {},
    hullAndJointSearchRequests: {},
    hullOrJointSearchRequests: {},
    hullOrSystemTypeOrLeadTradeSearchRequests: {},
    systemTypeAndLeadTradeSearchRequests: {},
    postLeadSignOffRequests: {},
    postPolySignOffRequests: {},
    postCpjSignOffRequests: {},
    getMyInfoOqeRequests: {},
    ersSignOffRequests: {},
    addCommentToErsRequests: {},
    pqsUpdateRequests: {},
    postCpjRoutingRequests: {},
    putCpjRoutingRequests: {},
    printCpjCardRequests: {},
    updateWelderQualRequest: null,
    postWeldProcedureRequests: {},
    postWeldProcedureActionRequests: {},
    getWeldProcedureBySequenceRequests: {},
    getCpjMicRequests: {},
    getMakeFromNNRequests: {},
    validateCpjPqsRequests: {},
    updateCpjTestConsumableRequests: {},
    cpjAssignments: {},
    deprogressRequests: {},
    temperatureRequests: {}
};

export default function ersReducer(state = defaultState, action: ActionArgs): IDefaultState  {
    const xrefSeqKey = action?.seq? `${action?.xref}_${action?.seq}` : `${action?.xref}`;
    const xrefHullJointKey = `${action?.xref}_${action?.hull}_${action?.joint}`;
    const hullJointKey = `${action?.hull}_${action?.joint}`;
    const systemTypeLeadTradeKey = `${action?.systemType}_${action?.leadTrade}`;
    const xrefActionKey = `${action?.xref}_${action?.action}`;
    const badgeLTKey = `${action?.badge}_${action?.leadtrade}${action.position ? "_position" : ""}`;
    const techSheetRevKey = `${action?.techSheet}_${action?.rev}`;
    const techSheetThicknessKey = `${action?.techSheet}_${action?.thickness2}`;
    const hullDypnKey =  `${action?.hull}_${action?.dypn}`;
    const hullsystemTypeLeadTradeKey = `${action?.page}_${action?.rowsPerPage}_${action?.hull}_${action?.systemType}_${action?.leadTrade}_${action?.nextJob}`;
    const hullsystemTypeKey = `${action?.page}_${action?.rowsPerPage}_${action?.hull}_${action?.systemType}`;

    let newState: IDefaultState;

    switch (action.type) {
        case GET_ERS_DETAILS_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersDetails: {...state.ersDetails, [xrefSeqKey]:{...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_DETAILS_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, ersDetails: {...state.ersDetails, [xrefSeqKey]:{...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_DETAILS_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersDetails: {...state.ersDetails, [xrefSeqKey]:{...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_CPJ_ASSIGNMENTS_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, cpjAssignments: {...state.cpjAssignments, [xrefHullJointKey]:{...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_CPJ_ASSIGNMENTS_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, cpjAssignments: {...state.cpjAssignments, [xrefHullJointKey]:{...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_CPJ_ASSIGNMENTS_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, cpjAssignments: {...state.cpjAssignments, [xrefHullJointKey]:{...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_CPJ_TEMPERATURES_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, temperatureRequests: {...state.temperatureRequests, [techSheetThicknessKey]:{...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_CPJ_TEMPERATURES_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, temperatureRequests: {...state.temperatureRequests, [techSheetThicknessKey]:{...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_CPJ_TEMPERATURES_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, temperatureRequests: {...state.temperatureRequests, [techSheetThicknessKey]:{...DEFAULT_FAILURE_PROPS(action)}}};

        case BULK_ERS_INFO_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            newState = {...state, ersDetails: {...state.ersDetails}};
            (action?.body as string[])?.forEach(record => {
                if(!record) return;
                newState.ersDetails[record] = {...newState.ersDetails[record], ...DEFAULT_REQUEST_PROPS(action)};
            });
            return newState;
        case BULK_ERS_INFO_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            newState = {...state, ersDetails: {...state.ersDetails}};
            (action?.body as string[])?.forEach(record => {
                const ersRecord = action.data && action.data.find((ers: ErsDetails) => ers.xref === record);
                if(!ersRecord) return;
                // console.log(record, 'Traverse the response and find the data!');
                newState.ersDetails[record] = {...newState.ersDetails[record], ...DEFAULT_SUCCESS_PROPS(action), data: cleanDesktopData(ersRecord)};
            });
            return newState; 
        case BULK_ERS_INFO_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            newState = {...state, ersDetails: {...state.ersDetails}};
            (action?.body as string[])?.forEach(record => {
                if(!record) return;
                newState.ersDetails[record] = {...newState.ersDetails[record], ...DEFAULT_FAILURE_PROPS(action)};
            });
            return newState;
            
        case GET_ERS_INFO_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersInfo: {...state.ersInfo, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_INFO_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, ersInfo: {...state.ersInfo, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_INFO_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersInfo: {...state.ersInfo, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ERS_SHIELDING_LEAD_REQ_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersLeadInstallRequirements: {...state.ersLeadInstallRequirements, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_SHIELDING_LEAD_REQ_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, ersLeadInstallRequirements: {...state.ersLeadInstallRequirements, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_SHIELDING_LEAD_REQ_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersLeadInstallRequirements: {...state.ersLeadInstallRequirements, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ERS_SHIELDING_POLY_REQ_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersPolyInstallRequirements: {...state.ersPolyInstallRequirements, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_SHIELDING_POLY_REQ_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, ersPolyInstallRequirements: {...state.ersPolyInstallRequirements, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_SHIELDING_POLY_REQ_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersPolyInstallRequirements: {...state.ersPolyInstallRequirements, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ERS_RELATED_SHIELDING_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersRelatedShielding: {...state.ersRelatedShielding, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_RELATED_SHIELDING_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, ersRelatedShielding: {...state.ersRelatedShielding, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_RELATED_SHIELDING_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersRelatedShielding: {...state.ersRelatedShielding, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};
           
        case CONVERT_SHIELDING_LEAD_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, convertShieldingLeadRequests: {...state.convertShieldingLeadRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case CONVERT_SHIELDING_LEAD_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, convertShieldingLeadRequests: {...state.convertShieldingLeadRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case CONVERT_SHIELDING_LEAD_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, convertShieldingLeadRequests: {...state.convertShieldingLeadRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};
                
        case CONVERT_SHIELDING_POLY_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, convertShieldingPolyRequests: {...state.convertShieldingPolyRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case CONVERT_SHIELDING_POLY_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, convertShieldingPolyRequests: {...state.convertShieldingPolyRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case CONVERT_SHIELDING_POLY_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, convertShieldingPolyRequests: {...state.convertShieldingPolyRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_ERS_BY_HULL_AND_JOINT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, hullAndJointSearchRequests: {...state.hullAndJointSearchRequests, [hullJointKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_BY_HULL_AND_JOINT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, hullAndJointSearchRequests: {...state.hullAndJointSearchRequests, [hullJointKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_BY_HULL_AND_JOINT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, hullAndJointSearchRequests: {...state.hullAndJointSearchRequests, [hullJointKey]: {...DEFAULT_FAILURE_PROPS(action)}}};
        
        case GET_ERS_SEARCH_HULL_OR_JOINT_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, hullOrJointSearchRequests: {...state.hullOrJointSearchRequests, [hullJointKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_SEARCH_HULL_OR_JOINT_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, hullOrJointSearchRequests: {...state.hullOrJointSearchRequests, [hullJointKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_SEARCH_HULL_OR_JOINT_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, hullOrJointSearchRequests: {...state.hullOrJointSearchRequests, [hullJointKey]: {...DEFAULT_FAILURE_PROPS(action)}}};
        
        //PMO-798 - FLEXHOSE    
        case GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE_ACTION_TYPE[NET_STATUS.REQUEST_TYPE]:
            return {...state, hullOrSystemTypeOrLeadTradeSearchRequests: {...state.hullOrSystemTypeOrLeadTradeSearchRequests, [hullsystemTypeLeadTradeKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE_ACTION_TYPE[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, hullOrSystemTypeOrLeadTradeSearchRequests: {...state.hullOrSystemTypeOrLeadTradeSearchRequests, [hullsystemTypeLeadTradeKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE_ACTION_TYPE[NET_STATUS.FAILURE_TYPE]:
            return {...state, hullOrSystemTypeOrLeadTradeSearchRequests: {...state.hullOrSystemTypeOrLeadTradeSearchRequests, [hullsystemTypeLeadTradeKey]: {...DEFAULT_FAILURE_PROPS(action)}}};
        
        //PMO-798 - FLEXHOSE   - without lead trade
        case GET_ERS_XREF_SEARCH_HULL_SYSTEMTYPE_ACTION_TYPE[NET_STATUS.REQUEST_TYPE]:
            return {...state, hullOrSystemTypeOrLeadTradeSearchRequests: {...state.hullOrSystemTypeOrLeadTradeSearchRequests, [hullsystemTypeKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_ERS_XREF_SEARCH_HULL_SYSTEMTYPE_ACTION_TYPE[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, hullOrSystemTypeOrLeadTradeSearchRequests: {...state.hullOrSystemTypeOrLeadTradeSearchRequests, [hullsystemTypeKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_ERS_XREF_SEARCH_HULL_SYSTEMTYPE_ACTION_TYPE[NET_STATUS.FAILURE_TYPE]:
            return {...state, hullOrSystemTypeOrLeadTradeSearchRequests: {...state.hullOrSystemTypeOrLeadTradeSearchRequests, [hullsystemTypeKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        // case GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
        //     return {...state, systemTypeAndLeadTradeSearchRequests: {...state.systemTypeAndLeadTradeSearchRequests, [systemTypeLeadTradeKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        // case GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
        //     action.data = cleanDesktopData(action.data);
        //     return {...state, systemTypeAndLeadTradeSearchRequests: {...state.systemTypeAndLeadTradeSearchRequests, [systemTypeLeadTradeKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        // case GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
        //     return {...state, systemTypeAndLeadTradeSearchRequests: {...state.systemTypeAndLeadTradeSearchRequests, [systemTypeLeadTradeKey]: {...DEFAULT_FAILURE_PROPS(action)}}};


        case POST_LEAD_SIGN_OFF_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, postLeadSignOffRequests: {...state.postLeadSignOffRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_LEAD_SIGN_OFF_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, postLeadSignOffRequests: {...state.postLeadSignOffRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_LEAD_SIGN_OFF_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, postLeadSignOffRequests: {...state.postLeadSignOffRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case POST_POLY_SIGN_OFF_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, postPolySignOffRequests: {...state.postPolySignOffRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_POLY_SIGN_OFF_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, postPolySignOffRequests: {...state.postPolySignOffRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_POLY_SIGN_OFF_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, postPolySignOffRequests: {...state.postPolySignOffRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case POST_CPJ_SIGN_OFF_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, postCpjSignOffRequests: {...state.postCpjSignOffRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_CPJ_SIGN_OFF_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, postCpjSignOffRequests: {...state.postCpjSignOffRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_CPJ_SIGN_OFF_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, postCpjSignOffRequests: {...state.postCpjSignOffRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};
        
        case GET_MY_INFO_OQE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, getMyInfoOqeRequests: {...state.getMyInfoOqeRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_MY_INFO_OQE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, getMyInfoOqeRequests: {...state.getMyInfoOqeRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_MY_INFO_OQE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, getMyInfoOqeRequests: {...state.getMyInfoOqeRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case POST_ERS_SIGNATURE_SIGN_OFF_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, ersSignOffRequests: {...state.ersSignOffRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_ERS_SIGNATURE_SIGN_OFF_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, ersSignOffRequests: {...state.ersSignOffRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_ERS_SIGNATURE_SIGN_OFF_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, ersSignOffRequests: {...state.ersSignOffRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case ADD_COMMENT_TO_ERS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, addCommentToErsRequests: {...state.addCommentToErsRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case ADD_COMMENT_TO_ERS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, addCommentToErsRequests: {...state.addCommentToErsRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case ADD_COMMENT_TO_ERS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, addCommentToErsRequests: {...state.addCommentToErsRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};
            
        case PQS_UPDATE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, pqsUpdateRequests: {...state.pqsUpdateRequests, [action?.qualId]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case PQS_UPDATE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, pqsUpdateRequests: {...state.pqsUpdateRequests, [action?.qualId]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case PQS_UPDATE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, pqsUpdateRequests: {...state.pqsUpdateRequests, [action?.qualId]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case POST_CPJ_ROUTING_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, postCpjRoutingRequests: {...state.postCpjRoutingRequests, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_CPJ_ROUTING_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, postCpjRoutingRequests: {...state.postCpjRoutingRequests, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_CPJ_ROUTING_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, postCpjRoutingRequests: {...state.postCpjRoutingRequests, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case PUT_CPJ_ROUTING_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, putCpjRoutingRequests: {...state.putCpjRoutingRequests, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case PUT_CPJ_ROUTING_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, putCpjRoutingRequests: {...state.putCpjRoutingRequests, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case PUT_CPJ_ROUTING_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, putCpjRoutingRequests: {...state.putCpjRoutingRequests, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case PRINT_CPJ_CARD_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, printCpjCardRequests: {...state.printCpjCardRequests, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case PRINT_CPJ_CARD_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, printCpjCardRequests: {...state.printCpjCardRequests, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case PRINT_CPJ_CARD_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, printCpjCardRequests: {...state.printCpjCardRequests, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case UPDATE_CPJ_WELDER_QUAL_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, updateWelderQualRequest: {...DEFAULT_REQUEST_PROPS(action)}};
        case UPDATE_CPJ_WELDER_QUAL_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, updateWelderQualRequest: {...DEFAULT_SUCCESS_PROPS(action)}};
        case UPDATE_CPJ_WELDER_QUAL_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, updateWelderQualRequest: {...DEFAULT_FAILURE_PROPS(action)}};

        case POST_WELD_PROCEDURE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, postWeldProcedureRequests: {...state.postWeldProcedureRequests, [action?.xref]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_WELD_PROCEDURE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, postWeldProcedureRequests: {...state.postWeldProcedureRequests, [action?.xref]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_WELD_PROCEDURE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, postWeldProcedureRequests: {...state.postWeldProcedureRequests, [action?.xref]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case POST_WELD_PROCEDURE_ACTION_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, postWeldProcedureActionRequests: {...state.postWeldProcedureActionRequests, [xrefActionKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case POST_WELD_PROCEDURE_ACTION_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, postWeldProcedureActionRequests: {...state.postWeldProcedureActionRequests, [xrefActionKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case POST_WELD_PROCEDURE_ACTION_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, postWeldProcedureActionRequests: {...state.postWeldProcedureActionRequests, [xrefActionKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_WELD_PROCEDURE_BY_SEQUENCE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, getWeldProcedureBySequenceRequests: {...state.getWeldProcedureBySequenceRequests, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_WELD_PROCEDURE_BY_SEQUENCE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, getWeldProcedureBySequenceRequests: {...state.getWeldProcedureBySequenceRequests, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_WELD_PROCEDURE_BY_SEQUENCE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, getWeldProcedureBySequenceRequests: {...state.getWeldProcedureBySequenceRequests, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_CPJ_MIC_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, getCpjMicRequests: {...state.getCpjMicRequests, [action?.mic]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_CPJ_MIC_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, getCpjMicRequests: {...state.getCpjMicRequests, [action?.mic]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_CPJ_MIC_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, getCpjMicRequests: {...state.getCpjMicRequests, [action?.mic]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case GET_MAKE_FROM_NN_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, getMakeFromNNRequests: {...state.getMakeFromNNRequests, [hullDypnKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case GET_MAKE_FROM_NN_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            action.data = cleanDesktopData(action.data);
            return {...state, getMakeFromNNRequests: {...state.getMakeFromNNRequests, [hullDypnKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case GET_MAKE_FROM_NN_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, getMakeFromNNRequests: {...state.getMakeFromNNRequests, [hullDypnKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case VALIDATE_CPJ_PQS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, validateCpjPqsRequests: {...state.validateCpjPqsRequests, [badgeLTKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case VALIDATE_CPJ_PQS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, validateCpjPqsRequests: {...state.validateCpjPqsRequests, [badgeLTKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case VALIDATE_CPJ_PQS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, validateCpjPqsRequests: {...state.validateCpjPqsRequests, [badgeLTKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case UPDATE_CPJ_TEST_CONSUMABLE_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, updateCpjTestConsumableRequests: {...state.updateCpjTestConsumableRequests, [techSheetRevKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case UPDATE_CPJ_TEST_CONSUMABLE_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, updateCpjTestConsumableRequests: {...state.updateCpjTestConsumableRequests, [techSheetRevKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case UPDATE_CPJ_TEST_CONSUMABLE_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, updateCpjTestConsumableRequests: {...state.updateCpjTestConsumableRequests, [techSheetRevKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        case DEPROGRESS_ACTION_TYPES[NET_STATUS.REQUEST_TYPE]:
            return {...state, deprogressRequests: {...state.deprogressRequests, [xrefSeqKey]: {...DEFAULT_REQUEST_PROPS(action)}}};
        case DEPROGRESS_ACTION_TYPES[NET_STATUS.SUCCESS_TYPE]:
            return {...state, deprogressRequests: {...state.deprogressRequests, [xrefSeqKey]: {...DEFAULT_SUCCESS_PROPS(action)}}};
        case DEPROGRESS_ACTION_TYPES[NET_STATUS.FAILURE_TYPE]:
            return {...state, deprogressRequests: {...state.deprogressRequests, [xrefSeqKey]: {...DEFAULT_FAILURE_PROPS(action)}}};

        default:
            return state;
    }
};
