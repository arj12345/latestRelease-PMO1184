import {
  BURN_JS_RTI_B4,
  BURN_JS_TFA_B4,
  CAULK_JS_RTI_C4,
  P1_INT_KICK_CORRECTED,
  P1_INT_LAYER_INSPECTION, PIP_TRADE_RTI_P1,
  POLY_CHECK,
  POLY_LAYER,
  PROCESS_TYPES, ROASSIGN,
  WELDINT_OR_FINAL
} from '../../../constants/Strings';
import { ErsDetails, ModelView, WeldProc } from '../../../model';
import { GatherAllData } from '../../../model/internal/Miscellaneous';
import getProcessType, { allLEADTypes, getPreviousSeq, isLayeredRouting } from '../../../utils/ers';
import { executeOption, Options, reportAndReject } from '../../common';
import { selectMyInfo, selectPmiViewsRequest, selectPreferences } from '../../selectors';
import { DispatchType, RootState } from '../../store';
import {
  gatherAllProcessData,
  getAllCPJSignatures,
  getCpjAssignments,
  getCPJRoutings,
  getCurrentLayer,
  getCurrentRouting,
  getERSDetails,
  getERSDetailsBulk,
  getERSInfo, getERSOverallSeqData,
  getERSRelatedShielding,
  getERSShieldingLeadReq,
  getERSShieldingPolyReq,
  getLeadThickness,
  getOverrides,
  getPmiViewImage,
  getPmiViews,
  getPolyFirstLayerType,
  getRequiredValidations, getReworkSignatures,
  getStopLightStatus,
  getThicknessSummary, getValidateMultipleSigns,
  getWeldProcedureBySequence,
  searchErsByHullAndJoint,
  searchXREFsByHullandSystemType,
  searchXREFsByHullOrSystemTypeOrLeadTrade
} from '..';
import { getPermissions } from '../permissions';
import { updatePreferences } from '../preferences';
import { Result } from '../../../model/ers/ErsSearch';
import preferences from '../../reducers/preferences';
import { useSelector } from "react-redux";

const MAX_LIST_SIZE = 25;
export const updateFavoriteErslist = (userOptions: Options, xref: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) return reportAndReject(dispatch, 'Cannot update favorites list without xref');
    const cache = selectPreferences(getState());
    const favoriteERS = cache.data?.favoritesErs || [];
    const favoriteErsSize = favoriteERS.length;
    let sortedList = [
      ...favoriteERS.sort((a, b) => {
        return new Date(a.dateCreated).getTime() - new Date(b.dateCreated).getTime();
      }),
    ];
    const index = sortedList.findIndex((ers) => ers.xref === xref);

    if (index === -1) {
      if (favoriteErsSize === MAX_LIST_SIZE) {
        sortedList[0] = { xref: xref, dateCreated: new Date() };
      } else {
        sortedList.push({ xref: xref, dateCreated: new Date() });
      }
    } else {
      sortedList = sortedList.filter((ers) => ers.xref !== xref);
    }
    return dispatch(updatePreferences({ cancelTokenSource: userOptions.cancelTokenSource }, { favoritesErs: [...sortedList] }));
  };
};

export const updateRecentErslist = (userOptions: Options, xref: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) return reportAndReject(dispatch, 'Cannot update recent ers list without xref');
    const cache = selectPreferences(getState());
    const recentlyViewedErs = cache.data?.recentlyViewedErs || [];
    const recentlyViewedErsSize = recentlyViewedErs.length;
    const sortedList = [
      ...recentlyViewedErs.sort((a, b) => {
        return new Date(a.dateCreated).getTime() - new Date(b.dateCreated).getTime();
      }),
    ];
    const index = sortedList.findIndex((ers) => ers.xref === xref);

    if (index === -1) {
      if (recentlyViewedErsSize === MAX_LIST_SIZE) {
        sortedList[0] = { xref: xref, dateCreated: new Date() }; //replace the oldest element in the array
      } else {
        sortedList.push({ xref: xref, dateCreated: new Date() });
      }
    } else {
      sortedList[index] = { ...sortedList[index], dateCreated: new Date() };
    }
    return dispatch(updatePreferences({ cancelTokenSource: userOptions.cancelTokenSource }, { recentlyViewedErs: [...sortedList] }));
  };
};

export const loadAllErsRelatedData = (userOptions: Options, xref: string) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    if (!xref) return reportAndReject(dispatch, 'Cannot pull Ers Data for unknown xref');
    let ersDetails;
    let currentRouting

    const userInfo = selectMyInfo(getState())

    try {
      ersDetails = await dispatch(getERSDetails(userOptions, xref));
      const { hull, jointNum, sequence } = ersDetails;

      const processType = getProcessType(ersDetails);

      await dispatch(getERSInfo(userOptions, xref, sequence))
      await dispatch(getPermissions(userOptions, processType));

      if (processType === PROCESS_TYPES.OTHER) {
        if (sequence && sequence !== "01") {
          const previousSeq = getPreviousSeq(sequence)
          dispatch(getERSDetails(userOptions, xref, previousSeq)).catch(Error)
        }
      }

      if (processType !== PROCESS_TYPES.OTHER) {
        await dispatch(getAllCPJSignatures(userOptions, xref))
        await dispatch(getCurrentRouting(userOptions, xref, ersDetails.sequence));

        await dispatch(getERSOverallSeqData(userOptions, xref))

        //Getting permissions based on process type

        await dispatch(getCPJRoutings(userOptions, xref));
        await dispatch(getOverrides(userOptions, xref, ersDetails.sequence, processType));
        //Getting all related process data for xref
        const processData = (await dispatch(gatherAllProcessData(userOptions, xref, ersDetails.sequence, processType))) as GatherAllData;
        currentRouting = processData?.overallData?.[0]?.currentRouting;

        await dispatch(getReworkSignatures(userOptions, xref, ersDetails.sequence, processType)).catch(Error);

        //Getting required validations
        if (currentRouting) {
          await dispatch(getRequiredValidations(userOptions, processType, currentRouting));

          if (isLayeredRouting(currentRouting)) {
            await dispatch(getCurrentLayer(userOptions, xref, ersDetails.sequence, processType, currentRouting));
          }

        }
      }

      if (processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) {
        await dispatch(getCpjAssignments(userOptions, xref, hull, jointNum));
      }

      if (processType === PROCESS_TYPES.POLY) {
        await dispatch(getStopLightStatus(userOptions, xref, ersDetails.sequence));
        await dispatch(getThicknessSummary(userOptions, xref, ersDetails.sequence));
        await dispatch(getERSShieldingPolyReq(userOptions, xref, ersDetails.sequence));
        await dispatch(getPolyFirstLayerType(userOptions, xref, ersDetails.sequence));
      }
      if (processType === PROCESS_TYPES.POLY || allLEADTypes(processType)) {
        await dispatch(getERSRelatedShielding(userOptions, xref)).catch(Error);
      }

      if (allLEADTypes(processType)) {
        if (currentRouting === PIP_TRADE_RTI_P1 || currentRouting === CAULK_JS_RTI_C4 || currentRouting === BURN_JS_RTI_B4) {
          await dispatch(getValidateMultipleSigns(userOptions, xref, ersDetails.sequence, processType, currentRouting, userInfo?.data?.badge || ""))
        }

        await dispatch(getERSShieldingLeadReq(userOptions, xref, ersDetails.sequence));
        await dispatch(getLeadThickness(userOptions, xref, ersDetails.sequence, processType));
      }


      return ersDetails;


    } catch (error) {
      executeOption('onError', userOptions, error);
      throw error
    }

  }
};

export const loadPmiViews = (userOptions: Options, xref: string, workOrderSpecific: boolean) => {
  return async (dispatch: DispatchType, getState: () => RootState) => {
    const cache = selectPmiViewsRequest(getState(), xref, workOrderSpecific);
    if (cache) {
      const modelViews: ModelView[] = cache.data;

      if (Array.isArray(modelViews)) {
        modelViews.forEach((modelView: ModelView) => {
          const { viewName, owningModelId, owningModelRev } = modelView;
          dispatch(getPmiViewImage(userOptions, viewName, owningModelId, owningModelRev));
        });
      }
    } else {
      return dispatch(getPmiViews(userOptions, xref, workOrderSpecific)).then((response) => {
        const modelViews: ModelView[] = Array.isArray(response) ? response :
          (response !== null && response !== undefined) ? response.data : [];

        modelViews.forEach((modelView: ModelView) => {
          const { viewName, owningModelId, owningModelRev } = modelView;
          dispatch(getPmiViewImage(userOptions, viewName, owningModelId, owningModelRev));
        });
      })
        .catch((error: any) => {
          executeOption('onError', userOptions, error);
          throw error;
        });
    }
  };
};

export const getErsDetailsFromJointAndHullSearch = (userOptions: Options, hull: string, joint: string) => {
  return async (dispatch: DispatchType) => {
    return dispatch(searchErsByHullAndJoint(userOptions, hull, joint)).then((value) => {
      const { outputdata } = value;
      if (outputdata && outputdata.response.length > 0) {
        const xrefsToFetch = outputdata.response.map((result: Result) => result.xref);
        dispatch(getERSDetailsBulk(userOptions, xrefsToFetch)).catch((_) => {
          xrefsToFetch.forEach((xref: string) => {
            dispatch(getERSDetails(userOptions, xref));
          });
        });
        return outputdata.response;
      } else {
        return [];
      }
    });
  };
};

export const loadWeldProcedureDataForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i <= currentSequenceInt; ++i) {
      const sequence = i < 10 ? `0${i}` : i.toString();
      await dispatch(getWeldProcedureBySequence(userOptions, xref, sequence)).catch();
    }
  }
};

export const loadErsInfoForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i < currentSequenceInt; ++i) {
      const sequence = i < 10 ? `0${i}` : i.toString();
      await dispatch(getERSInfo(userOptions, xref, sequence)).catch();
    }
  }
};

export const loadErsDetailsForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i <= currentSequenceInt; ++i) {
      const sequence = i < 10 ? `0${i}` : i.toString();
      await dispatch(getERSDetails(userOptions, xref, sequence)).catch();
    }
  }
};

export const loadPolyInstallRequirementsForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i < currentSequenceInt; ++i) {
      const sequence = i < 10 ? `0${i}` : i.toString();
      dispatch(getERSShieldingPolyReq(userOptions, xref, sequence)).catch();
    }
  }
};

export const loadLeadInstallRequirementsForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i < currentSequenceInt; ++i) {
      const sequence = i < 10 ? `0${i}` : i.toString();
      dispatch(getERSShieldingLeadReq(userOptions, xref, sequence)).catch();
    }
  }
};

//PMO-798 - FLEXHOSE
export const loadAllSearchPages = (userOptions: Options, hull: string, systemType: string, setPagesLoaded: any, totalPages: number, leadTrade?: string, nextJob?: string) => {
  return async (dispatch: DispatchType) => {

    for (let i = 1; i <= totalPages; ++i) {
      const iString = i.toString();
      dispatch(searchXREFsByHullOrSystemTypeOrLeadTrade(userOptions, iString, "100", hull, systemType, leadTrade, nextJob)).then((response: any) => {
        const tPages: string = response.totalPages;
        if (tPages === iString) {
          setPagesLoaded(true);
        }
      }).catch()
    }
  }
};

//PMO-798 - FLEXHOSE - Tech Review Report 
export const loadAllPagesForFlexHoseReport = (userOptions: Options, hull: string, systemType: string, setPagesLoaded: any, totalPages: number) => {
  return async (dispatch: DispatchType) => {

    for (let i = 1; i <= totalPages; ++i) {
      const iString = i.toString();
      dispatch(searchXREFsByHullandSystemType(userOptions, iString, "100", hull, systemType)).then((response: any) => {
        const tPages: string = response.totalPages;
        if (tPages === iString) {
          setPagesLoaded(true);
        }
      }).catch()
    }
  }
};
