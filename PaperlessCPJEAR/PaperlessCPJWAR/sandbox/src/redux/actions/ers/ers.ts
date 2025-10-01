import { genericRequest, selectCachedDataOnceResolved, reportAndReject, shouldReload, createActionTypes, Options, extractFromJson, genericChunkedRequest, jankServiceAdapter } from '../../common';
import { DispatchType, RootState } from '../../store';
import {
  ADD_COMMENT_TO_ERS,
  CONVERT_SHIELDING_LEAD,
  CONVERT_SHIELDING_POLY,
  GET_CPJ_MIC,
  GET_ERS_BY_HULL_AND_JOINT,
  GET_ERS_DETAILS,
  GET_ERS_INFO,
  GET_ERS_SEARCH_HULL_OR_JOINT,
  GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE,
  GET_ERS_SHIELDING_LEAD_REQ,
  GET_ERS_SHIELDING_POLY_REQ,
  GET_ERS_SHIELDING_RELATED,
  GET_MY_INFO_OQE,
  GET_WELD_PROCEDURE_BY_SEQUENCE,
  POST_CPJ_ROUTING,
  POST_CPJ_SIGN_OFF,
  POST_ERS_SIGNATURE_SIGN_OFF,
  POST_LEAD_SIGN_OFF,
  POST_POLY_SIGN_OFF,
  POST_WELD_PROCEDURE,
  POST_WELD_PROCEDURE_ACTION,
  PQS_UPDATE,
  PRINT_CPJ_CARD_RESPONSE,
  UPDATE_CPJ_TEST_CONSUMABLE,
  UPDATE_CPJ_WELDER_QUAL,
  VALIDATE_CPJ_PQS,
  GET_ERS_DETAILS_BULK,
  GET_CPJ_ASSIGNMENTS,
  DEPROGRESS,
  GET_CPJ_TEMPERATURES, GET_MAKE_FROM_NN, POST_POLY_ROUTING, POST_LEAD_ROUTING, 
  // GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE
} from '../../../constants/Urls';
import {
  selectAddCommentToErsRequest,
  selectConvertShieldingLeadRequest,
  selectConvertShieldingPolyRequest,
  selectErsDetails,
  selectErsInfo,
  selectErsLeadInstallRequirements,
  selectErsPolyInstallRequirements,
  selectErsRelatedShielding,
  selectErsSignOffRequest,
  selectGetCpjMicRequest,
  selectGetMyInfoOqeRequest,
  selectGetWeldProcedureBySequenceRequest,
  selectHullAndJointSearchRequest,
  selectHullOrJointSearchRequest,
  selectPostCpjRoutingRequest,
  selectPostCpjSignOffRequest,
  selectPostLeadSignOffRequest,
  selectPostPolySignOffRequest,
  selectPostWeldProcedureActionRequest,
  selectPostWeldProcedureRequest,
  selectPqsUpdateRequest,
  selectPrintCpjCardRequest,
  selectPutCpjRoutingRequest,
  selectUpdateCpjTestConsumable,
  selectUpdateWelderQualRequest,
  selectValidateCpjPqsRequest,
  selectCpjAssignments,
  selectCpjTemperatures, selectGetMakeFromNNRequest, selectHullOrSystemTypeOrLeadTradeSearchRequest, selectHullandSystemTypeSearchRequest,
} from '../../selectors';
import { ConvertShieldingParameters } from '../../../model';
import { PostCpjSignOffParameters, PostOtherSignOffParameters, PostSignOffParameters } from '../../../model/ers/ErsSignoff';
import {
  AddCommentToErsParameters,
    DeprogressParameters,
  PostCpjRoutingParameters,
  PostWeldProcedureParameters,
  PqsUpdateParameters,
  PrintCpjCardParameters,
  PutCpjRoutingParameters,
  UpdateCpjTestConsumableParameters,
  ValidateCpjPqsParameters,
  WelderQualParameters,
} from '../../../model/ers/Ers';
import chunk from '../../../utils/chunk';
import { ErsDetails, ErsDetailsState } from '../../../model';
import {PROCESS_TYPES} from "../../../constants/Strings";
import {allLEADTypes} from "../../../utils/ers";

export const GET_ERS_DETAILS_TYPES = createActionTypes('GET_ERS_DETAILS_TYPES');
export const getERSDetails = (userOptions: Options, xref: string, seq?: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) return reportAndReject(dispatch, 'Unable to fetch ERS Details for unknown xref.');
    const options = userOptions;
    const cache = selectErsDetails(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_DETAILS_TYPES, userOptions, { method: 'get', url: GET_ERS_DETAILS(xref, seq) }, { xref, seq }));
    } else {
      return await selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_ERS_INFO_TYPES = createActionTypes('GET_ERS_INFO_TYPES');
export const getERSInfo = (userOptions: Options, xref: string, seq?: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) {
      return reportAndReject(dispatch, 'Unable to fetch ERS Info for unknown xref.');
    }
    const options = userOptions;
    const cache = selectErsInfo(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_INFO_TYPES, userOptions, { method: 'get', url: GET_ERS_INFO(xref, seq) }, { xref, seq }));
    } else {
      return await selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_CPJ_ASSIGNMENTS_TYPES = createActionTypes('GET_CPJ_ASSIGNMENTS_TYPES');
export const getCpjAssignments = (userOptions: Options, xref: string, hull: string, joint: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) return reportAndReject(dispatch, 'Unable to fetch ERS Details for unknown xref.');
    const options = userOptions;
    const cache = selectCpjAssignments(getState(), xref, hull, joint);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_CPJ_ASSIGNMENTS_TYPES, userOptions, { method: 'get', url: GET_CPJ_ASSIGNMENTS(xref, hull, joint) }, { xref, hull, joint }));
    } else {
      return await selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_CPJ_TEMPERATURES_TYPES = createActionTypes('GET_CPJ_TEMPERATURES_TYPES');
export const getCpjTemperatures = (userOptions: Options, techSheet: string, thickness2: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectCpjTemperatures(getState(), techSheet, thickness2);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_CPJ_TEMPERATURES_TYPES, userOptions, { method: 'get', url: GET_CPJ_TEMPERATURES(techSheet, thickness2) }, { techSheet, thickness2 }));
    } else {
      return await selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_ERS_SHIELDING_LEAD_REQ_TYPES = createActionTypes('GET_ERS_SHIELDING_LEAD_REQ_TYPES');
export const getERSShieldingLeadReq = (userOptions: Options, xref: string, seq?: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) {
      return reportAndReject(dispatch, 'Unable to fetch Shielding Lead Reqs for unknown xref.');
    }
    const options = userOptions;
    const cache = selectErsLeadInstallRequirements(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_SHIELDING_LEAD_REQ_TYPES, userOptions, { method: 'get', url: GET_ERS_SHIELDING_LEAD_REQ(xref, seq) }, { xref, seq }));
    } else {
      return await selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_ERS_SHIELDING_POLY_REQ_TYPES = createActionTypes('GET_ERS_SHIELDING_POLY_REQ_TYPES');
export const getERSShieldingPolyReq = (userOptions: Options, xref: string, seq?: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) {
      return reportAndReject(dispatch, 'Unable to fetch Shielding Lead Reqs for unknown xref.');
    }
    const options = userOptions;
    const cache = selectErsPolyInstallRequirements(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_SHIELDING_POLY_REQ_TYPES, userOptions, { method: 'get', url: GET_ERS_SHIELDING_POLY_REQ(xref, seq) }, { xref, seq }));
    } else {
      return await selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_ERS_RELATED_SHIELDING_TYPES = createActionTypes('GET_ERS_RELATED_SHIELDING_TYPES');
export const getERSRelatedShielding = (userOptions: Options, xref: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) {
      return reportAndReject(dispatch, 'Unable to fetch Related Shielding for unknown xref.');
    }
    const options = userOptions;
    const cache = selectErsRelatedShielding(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_RELATED_SHIELDING_TYPES, userOptions, { method: 'get', url: GET_ERS_SHIELDING_RELATED(xref), adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
          }
        }) }, { xref }));
    } else {
      return await selectCachedDataOnceResolved(cache);
    }
  };
};



export const CONVERT_SHIELDING_LEAD_ACTION_TYPES = createActionTypes('CONVERT_SHIELDING_LEAD_ACTION_TYPES');
export const convertShieldingLead = (userOptions: Options, convertShieldingParameters: ConvertShieldingParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { xref } = convertShieldingParameters;
    const options = userOptions;
    const cache = selectConvertShieldingLeadRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(CONVERT_SHIELDING_LEAD_ACTION_TYPES, options, { method: 'post', url: CONVERT_SHIELDING_LEAD, data: convertShieldingParameters }, { xref }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const CONVERT_SHIELDING_POLY_ACTION_TYPES = createActionTypes('CONVERT_SHIELDING_POLY_ACTION_TYPES');
export const convertShieldingPoly = (userOptions: Options, convertShieldingParameters: ConvertShieldingParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { xref } = convertShieldingParameters;
    const options = userOptions;
    const cache = selectConvertShieldingPolyRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(CONVERT_SHIELDING_POLY_ACTION_TYPES, options, { method: 'post', url: CONVERT_SHIELDING_POLY, data: convertShieldingParameters }, { xref }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_ERS_BY_HULL_AND_JOINT_ACTION_TYPES = createActionTypes('GET_ERS_BY_HULL_AND_JOINT_ACTION_TYPES');
export const searchErsByHullAndJoint = (userOptions: Options, hull: string, joint: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectHullAndJointSearchRequest(getState(), hull, joint);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_BY_HULL_AND_JOINT_ACTION_TYPES, options, { method: 'get', url: GET_ERS_BY_HULL_AND_JOINT(hull, joint) }, { hull, joint }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

// export const GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE_ACTION_TYPES = createActionTypes('GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE_ACTION_TYPES');
// export const searchErsBySystemTypeAndLeadTrade = (userOptions: Options, systemType: string, leadTrade: string) => {
//   return async (dispatch: DispatchType, getState: () => RootState) => {
//     const options = userOptions;
//     const cache = selectSystemTypeAndLeadTradeSearchRequest(getState(), systemType, leadTrade);
//     const shouldExecute = shouldReload(cache, options);
//     if (shouldExecute) {
//       return dispatch(genericRequest(GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE_ACTION_TYPES, options, { method: 'get', url: GET_ERS_BY_SYSTEMTYPE_AND_LEADTRADE(systemType, leadTrade) }, { systemType, leadTrade }));
//     } else {
//       return selectCachedDataOnceResolved(cache);
//     }
//   };
// };

export const GET_ERS_SEARCH_HULL_OR_JOINT_ACTION_TYPES = createActionTypes('GET_ERS_SEARCH_HULL_OR_JOINT_ACTION_TYPES');
export const searchErsByHullOrJoint = (userOptions: Options, hull: string, joint: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectHullOrJointSearchRequest(getState(), hull, joint);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_SEARCH_HULL_OR_JOINT_ACTION_TYPES, options, { method: 'get', url: GET_ERS_SEARCH_HULL_OR_JOINT(hull, joint) }, { hull, joint }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

//PMO-798 - FLEXHOSE - with lead trade
export const GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE_ACTION_TYPE = createActionTypes('GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE_ACTION_TYPE');
export const searchXREFsByHullOrSystemTypeOrLeadTrade = (userOptions: Options, page: string, rowsPerPage: string, hull: string,  systemType: string, leadTrade?: string, nextJob?: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectHullOrSystemTypeOrLeadTradeSearchRequest(getState(),page, rowsPerPage, hull, systemType, leadTrade, nextJob);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE_ACTION_TYPE, options, { method: 'get', url: GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE(page, rowsPerPage, hull, systemType, leadTrade, nextJob) }, {page, rowsPerPage, hull, systemType, leadTrade, nextJob}));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

//PMO-798 - FLEXHOSE - without lead trade
export const GET_ERS_XREF_SEARCH_HULL_SYSTEMTYPE_ACTION_TYPE = createActionTypes('GET_ERS_XREF_SEARCH_HULL_SYSTEMTYPE_ACTION_TYPE');
export const searchXREFsByHullandSystemType = (userOptions: Options, page: string, rowsPerPage: string, hull: string,  systemType: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectHullandSystemTypeSearchRequest(getState(),page, rowsPerPage, hull, systemType);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_ERS_XREF_SEARCH_HULL_SYSTEMTYPE_ACTION_TYPE, options, { method: 'get', url: GET_ERS_XREF_SEARCH_HULL_LEAD_TRADE_SYSTEMTYPE(page, rowsPerPage, hull, systemType) }, {page, rowsPerPage, hull, systemType}));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const POST_LEAD_SIGN_OFF_ACTION_TYPES = createActionTypes('POST_LEAD_SIGN_OFF_ACTION_TYPES');
export const postLeadSignOff = (userOptions: Options, xref: string, postSignOffParameters: PostSignOffParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectPostLeadSignOffRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(POST_LEAD_SIGN_OFF_ACTION_TYPES, options, { method: 'post', url: POST_LEAD_SIGN_OFF(xref), data: postSignOffParameters, adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.description || 'An unknown error occurred',
          },
        }), }, { xref }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const POST_POLY_SIGN_OFF_ACTION_TYPES = createActionTypes('POST_POLY_SIGN_OFF_ACTION_TYPES');
export const postPolySignOff = (userOptions: Options, xref: string, postSignOffParameters: PostSignOffParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectPostPolySignOffRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(POST_LEAD_SIGN_OFF_ACTION_TYPES, options, { method: 'post', url: POST_POLY_SIGN_OFF(xref), data: postSignOffParameters, adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.description || 'An unknown error occurred',
          },
        }), }, { xref }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const POST_CPJ_SIGN_OFF_ACTION_TYPES = createActionTypes('POST_CPJ_SIGN_OFF_ACTION_TYPES');
export const postCpjSignOff = (userOptions: Options, xref: string, postSignOffParameters: PostCpjSignOffParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectPostCpjSignOffRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(POST_CPJ_SIGN_OFF_ACTION_TYPES, options, { method: 'post', url: POST_CPJ_SIGN_OFF(xref), data: postSignOffParameters }, { xref }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_MY_INFO_OQE_ACTION_TYPES = createActionTypes('GET_MY_INFO_OQE_ACTION_TYPES');
export const getMyInfoOqe = (userOptions: Options, xref: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectGetMyInfoOqeRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_MY_INFO_OQE_ACTION_TYPES, options, { method: 'get', url: GET_MY_INFO_OQE(xref) }, { xref }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const POST_ERS_SIGNATURE_SIGN_OFF_ACTION_TYPES = createActionTypes('POST_ERS_SIGNATURE_SIGN_OFF_ACTION_TYPES');
export const postErsSignatureSignOff = (userOptions: Options, xref: string, postSignOffParameters: PostOtherSignOffParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectErsSignOffRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(
        genericRequest(
          POST_ERS_SIGNATURE_SIGN_OFF_ACTION_TYPES,
          options,
          {
            method: 'post',
            url: POST_ERS_SIGNATURE_SIGN_OFF(xref),
            data: postSignOffParameters,
            adapter: jankServiceAdapter({
              200: {
                isCase: (response: any) => response?.data?.status === 'Failed',
                actualCode: 400,
                extractValue: (response: any) => response?.data?.responseMsg || 'An unknown error occurred',
              },
            }),
          },
          { xref }
        )
      );
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const ADD_COMMENT_TO_ERS_ACTION_TYPES = createActionTypes('ADD_COMMENT_TO_ERS_ACTION_TYPES');
export const addCommentToErs = (userOptions: Options, xref: string, addCommentToErsParameters: AddCommentToErsParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectAddCommentToErsRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(ADD_COMMENT_TO_ERS_ACTION_TYPES, options, { method: 'post', url: ADD_COMMENT_TO_ERS(xref), data: addCommentToErsParameters }, { xref }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const PQS_UPDATE_ACTION_TYPES = createActionTypes('PQS_UPDATE_ACTION_TYPES');
export const pqsUpdate = (userOptions: Options, pqsUpdateParameters: PqsUpdateParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { qualId } = pqsUpdateParameters;
    const options = userOptions;
    const cache = selectPqsUpdateRequest(getState(), qualId);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(PQS_UPDATE_ACTION_TYPES, options, { method: 'post', url: PQS_UPDATE, data: pqsUpdateParameters }, { qualId }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

function determineURLBasedOnProcessType (processType: string) {
  if(processType === PROCESS_TYPES.P1 ||  processType === PROCESS_TYPES.P2){
    return POST_CPJ_ROUTING
  }
  if(processType === PROCESS_TYPES.POLY){
    return POST_POLY_ROUTING
  }
  if(allLEADTypes(processType)){
    return POST_LEAD_ROUTING
  }

  return POST_CPJ_ROUTING
}

export const POST_CPJ_ROUTING_ACTION_TYPES = createActionTypes('POST_CPJ_ROUTING_ACTION_TYPES');
export const postCpjRouting = (userOptions: Options, postCpjRoutingParameters: PostCpjRoutingParameters, processType: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { xref, seq } = postCpjRoutingParameters;
    const options = userOptions;
    const cache = selectPostCpjRoutingRequest(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    // cpj status is not used on payloads for poly and lead
    if(processType === PROCESS_TYPES.POLY || allLEADTypes(processType)){
      postCpjRoutingParameters.cpj_status = undefined
    }

    if (shouldExecute) {
      return dispatch(
        genericRequest(
          POST_CPJ_ROUTING_ACTION_TYPES,
          options,
          {
            method: 'post',
            url:  determineURLBasedOnProcessType(processType),
            data: postCpjRoutingParameters,
            adapter: jankServiceAdapter({
              200: {
                isCase: (response: any) => response?.data?.status?.status === 'Failed',
                actualCode: 400,
                extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
              },
            }),
          },
          { xref, seq }
        )
      );
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const PUT_CPJ_ROUTING_ACTION_TYPES = createActionTypes('PUT_CPJ_ROUTING_ACTION_TYPES');
export const putCpjRouting = (userOptions: Options, putCpjRoutingParameters: PutCpjRoutingParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { xref, seq } = putCpjRoutingParameters;
    const options = userOptions;
    const cache = selectPutCpjRoutingRequest(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(
        genericRequest(
          PUT_CPJ_ROUTING_ACTION_TYPES,
          options,
          {
            method: 'put',
            url: POST_CPJ_ROUTING,
            data: putCpjRoutingParameters,
            adapter: jankServiceAdapter({
              200: {
                isCase: (response: any) => response?.data?.status?.status === 'Failed',
                actualCode: 400,
                extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
              },
            }),
          },
          { xref, seq }
        )
      );
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const PRINT_CPJ_CARD_ACTION_TYPES = createActionTypes('PRINT_CPJ_CARD_ACTION_TYPES');
export const printCpjCard = (userOptions: Options, printCpjCardParameters: PrintCpjCardParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { xref, seq } = printCpjCardParameters;
    const options = userOptions;
    const cache = selectPrintCpjCardRequest(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(PRINT_CPJ_CARD_ACTION_TYPES, options, { method: 'put', url: PRINT_CPJ_CARD_RESPONSE, data: printCpjCardParameters }, { xref, seq }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const UPDATE_CPJ_WELDER_QUAL_ACTION_TYPES = createActionTypes('UPDATE_CPJ_WELDER_QUAL_ACTION_TYPES');
export const updateCpjWeldQual = (userOptions: Options, welderQualParameters: WelderQualParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectUpdateWelderQualRequest(getState());
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(UPDATE_CPJ_WELDER_QUAL_ACTION_TYPES, options, { method: 'post', url: UPDATE_CPJ_WELDER_QUAL, data: welderQualParameters, adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
          },
        }), }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const POST_WELD_PROCEDURE_ACTION_TYPES = createActionTypes('POST_WELD_PROCEDURE_ACTION_TYPES');
export const postWeldProcedure = (userOptions: Options, xref: string, postWeldProcedureParameters: PostWeldProcedureParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectPostWeldProcedureRequest(getState(), xref);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(
        genericRequest(
          POST_WELD_PROCEDURE_ACTION_TYPES,
          options,
          {
            method: 'post',
            url: POST_WELD_PROCEDURE(xref),
            data: postWeldProcedureParameters,
            adapter: jankServiceAdapter({
              200: {
                isCase: (response: any) => response?.data?.status === 'Failed',
                actualCode: 400,
                extractValue: (response: any) => response?.data?.responseMsg || 'An unknown error occurred',
              },
            }),
          },
          { xref }
        )
      );
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const POST_WELD_PROCEDURE_ACTION_ACTION_TYPES = createActionTypes('POST_WELD_PROCEDURE_ACTION_ACTION_TYPES');
export const postWeldProcedureAction = (userOptions: Options, xref: string, action: string, postWeldProcedureParameters: PostWeldProcedureParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectPostWeldProcedureActionRequest(getState(), xref, action);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(
        genericRequest(
          POST_WELD_PROCEDURE_ACTION_ACTION_TYPES,
          options,
          {
            method: 'post',
            url: POST_WELD_PROCEDURE_ACTION(xref, action),
            data: postWeldProcedureParameters,
            adapter: jankServiceAdapter({
              200: {
                isCase: (response: any) => response?.data?.status === 'Failed',
                actualCode: 400,
                extractValue: (response: any) => response?.data?.responseMsg || 'An unknown error occurred',
              },
            }),
          },
          { xref, action }
        )
      );
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_WELD_PROCEDURE_BY_SEQUENCE_ACTION_TYPES = createActionTypes('GET_WELD_PROCEDURE_BY_SEQUENCE_ACTION_TYPES');
export const getWeldProcedureBySequence = (userOptions: Options, xref: string, seq: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectGetWeldProcedureBySequenceRequest(getState(), xref, seq);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_WELD_PROCEDURE_BY_SEQUENCE_ACTION_TYPES, options, { method: 'get', url: GET_WELD_PROCEDURE_BY_SEQUENCE(xref, seq) }, { xref, seq }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const GET_CPJ_MIC_ACTION_TYPES = createActionTypes('GET_CPJ_MIC_ACTION_TYPES');
export const getCpjMic = (userOptions: Options, mic: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectGetCpjMicRequest(getState(), mic);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_CPJ_MIC_ACTION_TYPES, options, { method: 'get', url: GET_CPJ_MIC(mic), adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
          },
        })}, { mic }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};


export const GET_MAKE_FROM_NN_ACTION_TYPES = createActionTypes('GET_MAKE_FROM_NN_ACTION_TYPES');
export const getMakeFromNN = (userOptions: Options, hull: string, dypn: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const options = userOptions;
    const cache = selectGetMakeFromNNRequest(getState(), hull, dypn);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(GET_MAKE_FROM_NN_ACTION_TYPES, options, { method: 'post', url: GET_MAKE_FROM_NN(hull), data: {dypn}, adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
          },
        })}, { hull, dypn}));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const VALIDATE_CPJ_PQS_ACTION_TYPES = createActionTypes('VALIDATE_CPJ_PQS_ACTION_TYPES');
export const validateCpjPqs = (userOptions: Options, validateCpjPqsParameters: ValidateCpjPqsParameters, position: boolean) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { badge, leadtrade } = validateCpjPqsParameters;
    const options = userOptions;
    const cache = selectValidateCpjPqsRequest(getState(), badge, leadtrade, position);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(genericRequest(VALIDATE_CPJ_PQS_ACTION_TYPES, options, { method: 'post', url: VALIDATE_CPJ_PQS, adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
          },
        }), data: validateCpjPqsParameters }, { badge, leadtrade, position }));
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

export const UPDATE_CPJ_TEST_CONSUMABLE_ACTION_TYPES = createActionTypes('UPDATE_CPJ_TEST_CONSUMABLE_ACTION_TYPES');
export const updateCpjTestConsumable = (userOptions: Options, updateCpjTestConsumableParameters: UpdateCpjTestConsumableParameters) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const { weldtechsheet: techSheet, weldrev: rev } = updateCpjTestConsumableParameters;
    const options = userOptions;
    const cache = selectUpdateCpjTestConsumable(getState(), techSheet, rev);
    const shouldExecute = shouldReload(cache, options);
    if (shouldExecute) {
      return dispatch(
        genericRequest(UPDATE_CPJ_TEST_CONSUMABLE_ACTION_TYPES, options, { method: 'post', url: UPDATE_CPJ_TEST_CONSUMABLE, adapter: jankServiceAdapter({
            200: {
              isCase: (response: any) => response?.data?.status?.status === 'Failed',
              actualCode: 400,
              extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
            }
          }), data: updateCpjTestConsumableParameters }, { techSheet, rev })
      );
    } else {
      return selectCachedDataOnceResolved(cache);
    }
  };
};

interface ErsDetailsStateWithXref {
  cache: ErsDetailsState;
  xref: string;
}

export const BULK_ERS_INFO_ACTION_TYPES = createActionTypes('GET_ERS_DETAILS_BULK_TYPES');
export const getERSDetailsBulk = (userOptions: Options, xrefs: string[]) => {
  return async (dispatch: DispatchType, getState: () => RootState): Promise<any> => {
    // Data integrity check
    if (!xrefs || !xrefs.length) return reportAndReject(dispatch, 'Cannot pull unspecified ers records!');
    // Cache check
    const state = getState();
    const xrefsToFetch: string[] = [],
      cached: ErsDetails[] = [],
      pending: ErsDetailsStateWithXref[] = [];
    xrefs.forEach((xref) => {
      const cache = selectErsDetails(state, xref);
      if (shouldReload(cache, userOptions)) {
        xref && xrefsToFetch.push(xref);
      } else if (cache.isFetching) {
        pending.push({ cache, xref });
      } else {
        cache.data && cached.push(cache.data);
      }
    });
    for (let wrapper of pending) {
      const resolvedData = (await selectCachedDataOnceResolved(wrapper.cache)) as ErsDetails[];
      const data = resolvedData && resolvedData.find((ers) => ers && ers.xref === wrapper.xref);
      data && cached.push(data);
    }
    if (xrefsToFetch && xrefsToFetch.length) {
      const chunks = chunk(xrefsToFetch, 100);
      const requestConfig = {
        method: 'put',
        url: GET_ERS_DETAILS_BULK,
        data: chunks,
        transformResponse: extractFromJson('ERSSO', []),
      };
      return dispatch(genericChunkedRequest(BULK_ERS_INFO_ACTION_TYPES, userOptions, requestConfig, chunks, { xrefs: xrefsToFetch })).then((responseData: ErsDetails[]) => [
        ...cached,
        ...responseData,
      ]);
    } else {
      return Promise.resolve(cached);
    }
  };
};

export const DEPROGRESS_ACTION_TYPES = createActionTypes("DEPROGRESS_ACTION_TYPES");
export const deprogress = (userOptions: Options, parameters: PutCpjRoutingParameters) => {
  return async (dispatch: DispatchType) => {
    const { xref, seq } = parameters;
    return dispatch(genericRequest(DEPROGRESS_ACTION_TYPES,
      userOptions,
      {
        method: "put", url: DEPROGRESS, data: parameters, adapter: jankServiceAdapter({
          200: {
            isCase: (response: any) => response?.data?.status?.status === 'Failed',
            actualCode: 400,
            extractValue: (response: any) => response?.data?.status?.description || 'An unknown error occurred',
          },
        }),
      },
      { xref, seq }));
  };
};
