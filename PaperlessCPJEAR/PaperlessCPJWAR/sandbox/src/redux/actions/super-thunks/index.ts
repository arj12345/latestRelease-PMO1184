import {
  P1_INT_KICK_CORRECTED,
  P1_INT_LAYER_INSPECTION,
  POLY_CHECK, 
  POLY_LAYER,
  PROCESS_TYPES,
  WELDINT_OR_FINAL
} from '../../../constants/Strings';
import {ErsDetails, ModelView, WeldProc} from '../../../model';
import {GatherAllData} from '../../../model/internal/Miscellaneous';
import getProcessType, {allLEADTypes} from '../../../utils/ers';
import {executeOption, Options, reportAndReject} from '../../common';
import {selectPmiViewsRequest, selectPreferences} from '../../selectors';
import {DispatchType, RootState} from '../../store';
import {
  gatherAllProcessData,
  getAllCPJSignatures,
  getCpjAssignments,
  getCPJRoutings,
  getCurrentLayer,
  getCurrentRouting,
  getERSDetails,
  getERSDetailsBulk,
  getERSInfo,
  getERSRelatedShielding,
  getERSShieldingLeadReq,
  getERSShieldingPolyReq,
  getLeadThickness,
  getOverrides,
  getPmiViewImage,
  getPmiViews,
  getPolyFirstLayerType,
  getRequiredValidations,
  getStopLightStatus,
  getThicknessSummary,
  getWeldProcedureBySequence,
  searchErsByHullAndJoint
} from '..';
import {getPermissions} from '../permissions';
import {updatePreferences} from '../preferences';
import {Result} from '../../../model/ers/ErsSearch';
import preferences from '../../reducers/preferences';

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
  return async (dispatch: DispatchType) => {
    if (!xref) return reportAndReject(dispatch, 'Cannot pull Ers Data for unknown xref');
    let ersDetails;
    let ersInfo;

    try {
      ersInfo = await Promise.all([dispatch(getERSDetails(userOptions, xref)), dispatch(getERSInfo(userOptions, xref)), dispatch(getAllCPJSignatures(userOptions, xref))]);
      ersDetails = ersInfo?.[0] as ErsDetails;

      ersDetails?.weldProcs?.forEach((weldProc: WeldProc) => {
        weldProc.wp_selected = weldProc.wp_selected.trim();
        weldProc.wp_prev_sel = weldProc.wp_prev_sel.trim();
        weldProc.wp_tech_sht = weldProc.wp_tech_sht.trim();
        weldProc.wp_revision = weldProc.wp_revision.trim();
        weldProc.wp_consum = weldProc.wp_consum.trim();
        weldProc.wp_proc = weldProc.wp_proc.trim();
        weldProc.wp_pos1 = weldProc.wp_pos1.trim();
        weldProc.wp_pos2 = weldProc.wp_pos2.trim();
        weldProc.wp_pos3 = weldProc.wp_pos3.trim();
        weldProc.wp_pos4 = weldProc.wp_pos4.trim();
        weldProc.wp_pos5 = weldProc.wp_pos5.trim();
        weldProc.wp_pos6 = weldProc.wp_pos6.trim();
        weldProc.sql_org_valu = weldProc.sql_org_valu.trim();
      });

      const processType = getProcessType(ersDetails);

      //Getting permissions based on process type
      await dispatch(getPermissions(userOptions, processType));

      if (processType !== PROCESS_TYPES.OTHER) {
        await dispatch(getCPJRoutings(userOptions, xref));
        await dispatch(getOverrides(userOptions, xref, ersDetails.sequence, processType));
        //Getting all related process data for xref
        const processData = (await dispatch(gatherAllProcessData(userOptions, xref, ersDetails.sequence, processType))) as GatherAllData;
        const currentRouting = processData?.overallData?.[0]?.currentRouting;

        //Getting required validations
        if (currentRouting) {
            await dispatch(getRequiredValidations(userOptions, processType, currentRouting));

          if (
            currentRouting === WELDINT_OR_FINAL ||
            currentRouting === P1_INT_LAYER_INSPECTION ||
            currentRouting === P1_INT_KICK_CORRECTED ||
            currentRouting === POLY_LAYER ||
            currentRouting === POLY_CHECK
          ) {
            await dispatch(getCurrentLayer(userOptions, xref, ersDetails.sequence, processType, currentRouting));
          }

          if(currentRouting ==="NQCI" || currentRouting === "NQCE"){
            await dispatch(getPolyFirstLayerType(userOptions, xref, ersDetails.sequence))
          }


        }
      }

      if (processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) {
        await dispatch(getCpjAssignments(userOptions, xref));
      }

      if (processType === PROCESS_TYPES.POLY) {
        await dispatch(getStopLightStatus(userOptions, xref, ersDetails.sequence));
        await dispatch(getThicknessSummary(userOptions, xref, ersDetails.sequence));
        await dispatch(getERSShieldingPolyReq(userOptions, xref));
      }
      if (processType === PROCESS_TYPES.POLY || allLEADTypes(processType)) {
        await dispatch(getERSRelatedShielding(userOptions, xref));
      }

      if (allLEADTypes(processType)) {
        await dispatch(getERSShieldingLeadReq(userOptions, xref));
        await dispatch(getLeadThickness(userOptions, xref, ersDetails.sequence, processType));
      }

      await dispatch(getCurrentRouting(userOptions, xref, ersDetails.sequence));
      return ersDetails;


    }catch(error){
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
                    const {viewName, owningModelId, owningModelRev} = modelView;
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
      const sequence = i < 10? `0${i}` : i.toString();
      dispatch(getWeldProcedureBySequence(userOptions, xref, sequence)).catch();
    }
  }
};

export const loadErsInfoForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i < currentSequenceInt; ++i) {
      const sequence = i < 10? `0${i}` : i.toString();
      dispatch(getERSInfo(userOptions, xref, sequence)).catch();
    }
  }
};

export const loadPolyInstallRequirementsForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i < currentSequenceInt; ++i) {
      const sequence = i < 10? `0${i}` : i.toString();
      dispatch(getERSShieldingPolyReq(userOptions, xref, sequence)).catch();
    }
  }
};

export const loadLeadInstallRequirementsForAllSequences = (userOptions: Options, xref: string, currentSequence: string) => {
  return async (dispatch: DispatchType) => {
    const currentSequenceInt = parseInt(currentSequence);
    for (let i = 1; i < currentSequenceInt; ++i) {
      const sequence = i < 10? `0${i}` : i.toString();
      dispatch(getERSShieldingLeadReq(userOptions, xref, sequence)).catch();
    }
  }
};
