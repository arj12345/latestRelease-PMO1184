import axios from "axios";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import getProcessType, { allLEADTypes } from "../utils/ers";
import { Options } from "../redux/common";
import { ThisMayTakeFewMinutes } from "../utils/ThisMayTakeFewMinutes";
import {
  ErsDetails,
  ModelView,
  PmiViewsState,
  SequenceErsDetails,
  SequenceErsInfo,
  SequenceLeadInstallRequirementsData,
  SequencePolyInstallRequirementsData,
  ViewKey
} from "../model";
import { DispatchType, RootState } from "../redux/store";
import {
  loadErsDetailsForAllSequences,
  loadErsInfoForAllSequences,
  loadLeadInstallRequirementsForAllSequences, loadPmiViews,
  loadPolyInstallRequirementsForAllSequences,
  loadWeldProcedureDataForAllSequences
} from "../redux/actions/super-thunks";
import { getOqeForProcessType, getStopLightStatuses, getThicknessSummarys, setAlertDialogProps } from "../redux/actions";
import {
  selectAllSequencesErsDetails,
  selectAllSequencesErsInfo,
  selectAllSequencesLeadInstallRequirements,
  selectAllSequencesPolyInstallRequirements,
  selectAllSequencesWeldProcedures,
  selectAttachments,
  selectCpjRoutings,
  selectCPJSignatures,
  selectGetOqeForProcessTypeRequest,
  selectMyInfo,
  selectPmiViewsRequest,
  selectProcessData,
  selectStopLightStatuses,
  selectThicknessSummarysData
} from "../redux/selectors";
import { SequenceWeldProcedure } from "../model/ers/Ers";
import GenerateP2PDF, { P2PdfProps } from "./GenerateP2PDF";
import { DEFAULT_ERROR_ALERT_MESSAGE, DEFAULT_ERROR_ALERT_TITLE, PROCESS_TYPES } from "../constants/Strings";
import GeneratePolyPDF, { PolyPdfProps } from "./GeneratePolyPDF";
import GenerateLeadPDF, { LeadPdfProps } from "./GenerateLeadPDF";
import { AlertDialogProps, AlertProps } from "@d604/origin-ui";
import { AppContext } from "../utils/LayoutWrapper";
import GenerateStructuralPDF, { StructuralPdfProps } from "./GenerateStructuralPDF";

interface PrintPDFReportProps {
  ersDetails: ErsDetails
  printReport: boolean
  isStructural: boolean
  setPrintReport: React.Dispatch<React.SetStateAction<boolean>>
}

export function PrintPDFReport({ printReport, ersDetails, isStructural, setPrintReport }: PrintPDFReportProps) {

  const dispatch: DispatchType = useDispatch();
  const { handleAddAlert } = useContext(AppContext);
  const { xref, sequence } = ersDetails;
  const cancelTokenSource = axios.CancelToken.source();
  const processType = getProcessType(ersDetails);
  const [shouldPrint, setShouldPrint] = useState(false);
  const allSequencesWeldProcedures = useSelector(
    (state: RootState) => selectAllSequencesWeldProcedures(state, xref, sequence)
  );
  const allSequencesErsInfo = useSelector(
    (state: RootState) => selectAllSequencesErsInfo(state, xref, sequence)
  );
  const allSequencesErsDetails = useSelector(
    (state: RootState) => selectAllSequencesErsDetails(state, xref, sequence)
  );
  const userInfo = useSelector((state: RootState) => selectMyInfo(state)).data;
  const processDataRequest = useSelector((state: RootState) =>
    selectProcessData(state, xref, sequence, processType)
  );
  const processData = processDataRequest?.data;
  const cpjSignaturesRequest = useSelector((state: RootState) => selectCPJSignatures(state, xref));
  const cpjSignatures = cpjSignaturesRequest?.data;
  const routingSummariesRequest = useSelector((state: RootState) => selectCpjRoutings(state, xref));
  const routingSummaries = routingSummariesRequest?.data;
  const oqeProcessTypeRequest = useSelector((state: RootState) =>
    selectGetOqeForProcessTypeRequest(state, processType)
  );
  const oqeProcessTypeData = oqeProcessTypeRequest?.data;
  const attachments = useSelector((state: RootState) => selectAttachments(state, xref, processType))?.data;
  const allSequencesPolyInstallRequirements = useSelector(
    (state: RootState) => selectAllSequencesPolyInstallRequirements(state, xref, sequence)
  );
  const allSequencesLeadInstallRequirements = useSelector(
    (state: RootState) => selectAllSequencesLeadInstallRequirements(state, xref, sequence)
  );
  const thicknessSummariesRequest = useSelector(
    (state: RootState) => selectThicknessSummarysData(state, xref, sequence)
  );
  const thicknessSummaries = thicknessSummariesRequest?.data;
  const stopLightStatusesRequest = useSelector((state: RootState) => selectStopLightStatuses(state, xref));
  const stopLightStatuses = stopLightStatusesRequest?.data;
  const pmiViewsRequest = useSelector<RootState, PmiViewsState | undefined>(
    (state: RootState) => selectPmiViewsRequest(state, xref, false)
  );
  const viewKeys: ViewKey[] = pmiViewsRequest?.data?.map((modelView: ModelView) => {
    return {
      viewName: modelView.viewName,
      owningModelId: modelView.owningModelId,
      owningModelRev: modelView.owningModelRev
    };
  }) || [];

  const hasAllStructuralDataLoaded = useCallback(() => {

    let allDataLoaded = !(oqeProcessTypeRequest?.isFetching.valueOf() ?? true) &&
      !(pmiViewsRequest?.isFetching.valueOf() ?? true);

    allSequencesErsInfo.forEach((sequenceErsInfo: SequenceErsInfo) => {
      allDataLoaded = allDataLoaded && sequenceErsInfo.isLoading === false;
    });

    allSequencesErsDetails.forEach((sequenceErsDetails: SequenceErsDetails) => {
      allDataLoaded = allDataLoaded && sequenceErsDetails.isLoading === false;
    });

    if (processType === PROCESS_TYPES.OTHER || processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) {
      allSequencesWeldProcedures.forEach((sequenceWeldProcedure: SequenceWeldProcedure) => {
        allDataLoaded = allDataLoaded && sequenceWeldProcedure.isLoading === false;
      });
    }
    return allDataLoaded;
  }, [oqeProcessTypeRequest, pmiViewsRequest,
    allSequencesErsInfo, allSequencesErsDetails, allSequencesWeldProcedures,
  ]);

  const hasAllCPJDataLoaded = useCallback(() => {

    let allDataLoaded = !(oqeProcessTypeRequest?.isFetching.valueOf() ?? true) &&
      !(routingSummariesRequest?.isFetching.valueOf() ?? true) &&
      !(cpjSignaturesRequest?.isFetching.valueOf() ?? true) &&
      !(processDataRequest?.isFetching.valueOf() ?? true) &&
      !(pmiViewsRequest?.isFetching.valueOf() ?? true);
    allSequencesErsInfo.forEach((sequenceErsInfo: SequenceErsInfo) => {
      allDataLoaded = allDataLoaded && sequenceErsInfo.isLoading === false;
    });
    if (processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) {
      allSequencesWeldProcedures.forEach((sequenceWeldProcedure: SequenceWeldProcedure) => {
        allDataLoaded = allDataLoaded && sequenceWeldProcedure.isLoading === false;
      });
    }
    else if (allLEADTypes(processType)) {
      allSequencesWeldProcedures.forEach((sequenceWeldProcedure: SequenceWeldProcedure) => {
        allDataLoaded = allDataLoaded && sequenceWeldProcedure.isLoading === false;
      });
      allSequencesLeadInstallRequirements.forEach((sequenceLeadInstallRequirements: SequenceLeadInstallRequirementsData) => {
        allDataLoaded = allDataLoaded && sequenceLeadInstallRequirements.isLoading === false;
      });
    }
    else if (processType === PROCESS_TYPES.POLY) {
      allDataLoaded = allDataLoaded && !(thicknessSummariesRequest?.isFetching.valueOf() ?? true);
      allDataLoaded = allDataLoaded && !(stopLightStatusesRequest?.isFetching.valueOf() ?? true);
      allSequencesPolyInstallRequirements.forEach((sequencePolyInstallRequirements: SequencePolyInstallRequirementsData) => {
        allDataLoaded = allDataLoaded && sequencePolyInstallRequirements.isLoading === false;
      });
    }
    return allDataLoaded;
  }, [oqeProcessTypeRequest, cpjSignaturesRequest, pmiViewsRequest, processDataRequest,
    routingSummariesRequest, allSequencesErsInfo, allSequencesWeldProcedures,
    allSequencesLeadInstallRequirements, allSequencesPolyInstallRequirements, stopLightStatusesRequest,
    thicknessSummariesRequest]);

  useEffect(() => {
    return () => {
      cancelTokenSource.cancel();
    }
  }, []);

  useEffect(() => {
    if (printReport) {
      const options: Options = {
        cancelTokenSource: cancelTokenSource,
        forceRefresh: true
      };
      if (processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2 || processType === PROCESS_TYPES.OTHER) {
        dispatch(loadWeldProcedureDataForAllSequences(options, xref, sequence)).catch(Error);
      }
      if (allLEADTypes(processType)) {
        dispatch(loadWeldProcedureDataForAllSequences(options, xref, sequence)).catch(Error);
        dispatch(loadLeadInstallRequirementsForAllSequences(options, xref, sequence)).catch(Error);
      }
      if (processType === PROCESS_TYPES.POLY) {
        dispatch(loadPolyInstallRequirementsForAllSequences(options, xref, sequence)).catch(Error);
        dispatch(getStopLightStatuses(options, xref)).catch(Error);
        dispatch(getThicknessSummarys(options, xref, sequence)).catch(Error);
      }
      dispatch(loadErsDetailsForAllSequences(options, xref, sequence)).catch(Error);
      dispatch(loadErsInfoForAllSequences(options, xref, sequence)).catch(Error);
      dispatch(getOqeForProcessType(options, processType)).catch(Error);
      if (!pmiViewsRequest) {
        (async () => {
          try {
            await dispatch(loadPmiViews(options, xref, false));
          } catch (error: any) {
            if (error?.response?.status !== 400) {
              const alertProps: AlertProps = {
                key: "PMI_ERROR",
                severity: "error",
                title: "PMI Views failed to load!",
                message: DEFAULT_ERROR_ALERT_MESSAGE
              };
              handleAddAlert(alertProps);
            }
          }
        })();
      }
      setShouldPrint(true);
    }
  }, [dispatch, xref, sequence, printReport, processType]);

  useEffect(() => {
    if (printReport && shouldPrint && ((!isStructural && hasAllCPJDataLoaded()) || (isStructural && hasAllStructuralDataLoaded()))) {
      executePrintPDFReport();
    }
  }, [printReport, shouldPrint, hasAllCPJDataLoaded, hasAllStructuralDataLoaded]);

  const executePrintPDFReport = () => {
    setShouldPrint(false);
    try {
      if (processType === PROCESS_TYPES.OTHER) {
        printStructuralReport();
      }
      else if (processType === PROCESS_TYPES.POLY) {
        printPolyReport();
      }
      else if (allLEADTypes(processType)) {
        printLeadReport();
      }
      else if (processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) {
        printP2Report();
      }
    } catch (error) {
      const alertDialogProps: AlertDialogProps = {
        open: true,
        onClose: handleCloseDialog,
        variant: "error",
        title: DEFAULT_ERROR_ALERT_TITLE,
        message: DEFAULT_ERROR_ALERT_MESSAGE,
        action: "close",
      };
      dispatch(setAlertDialogProps(alertDialogProps));
    } finally {
      setPrintReport(false);
    }
  };

  function handleCloseDialog() {
    const alertDialogProps: AlertDialogProps = {
      open: false,
      onClose: () => { }
    };
    dispatch(setAlertDialogProps(alertDialogProps));
  }

  function printStructuralReport() {
    const noNullsOrUndefined = userInfo && viewKeys && ersDetails && allSequencesErsInfo && allSequencesErsDetails && allSequencesWeldProcedures && oqeProcessTypeData;
    if (noNullsOrUndefined) {
      // if (noNullsOrUndefined && hasSufficientDataForP2()) {
      const props: StructuralPdfProps = {
        userInfo: userInfo,
        ersDetails: ersDetails,
        allSeqERSInfo: allSequencesErsInfo,
        allSeqERSDetails: allSequencesErsDetails,
        allSeqWeldProcs: allSequencesWeldProcedures,
        oqeProcessTypeData: oqeProcessTypeData,
        pmiViews: viewKeys
      };

      GenerateStructuralPDF(props);
    } else {
      throw (Error("error"));
    }
  }

  function printP2Report() {
    const noNullsOrUndefined = userInfo && cpjSignatures && routingSummaries && oqeProcessTypeData && processData &&
      attachments && viewKeys;
    if (noNullsOrUndefined && hasSufficientDataForP2()) {
      const props: P2PdfProps = {
        userInfo: userInfo,
        ersDetails: ersDetails,
        cpjGatherAllData: processData,
        allCPJSignatures: cpjSignatures,
        allCPJRoutingsSummary: routingSummaries,
        allSeqERSInfo: allSequencesErsInfo,
        allSeqWeldProcs: allSequencesWeldProcedures,
        oqeProcessTypeData: oqeProcessTypeData,
        allAttachments: attachments,
        pmiViews: viewKeys
      };
      GenerateP2PDF(props);
    } else {
      throw (Error("error"));
    }
  }

  function printPolyReport() {
    const noNullsOrUndefineds = userInfo && cpjSignatures && routingSummaries && oqeProcessTypeData &&
      processData && attachments;
    if (noNullsOrUndefineds && hasSufficientDataForPoly() && Array.isArray(stopLightStatuses)) {
      const props: PolyPdfProps = {
        userInfo: userInfo,
        ersDetails: ersDetails,
        cpjGatherAllData: processData,
        allCPJSignatures: cpjSignatures,
        allCPJRoutingsSummary: routingSummaries,
        allSeqERSInfo: allSequencesErsInfo,
        allThicknessSummaryData: thicknessSummaries,
        allSeqBayData: allSequencesPolyInstallRequirements,
        allAttachments: attachments,
        allStopLightStatus: stopLightStatuses,
        oqeProcessTypeData: oqeProcessTypeData,
        pmiViews: viewKeys
      };
      GeneratePolyPDF(props);
    } else {
      throw (Error("error"));
    }
  }

  function printLeadReport() {
    const noNullsOrUndefineds = userInfo && cpjSignatures && routingSummaries && oqeProcessTypeData &&
      processData && attachments;
    if (noNullsOrUndefineds && hasSufficientDataForLead()) {
      const props: LeadPdfProps = {
        userInfo: userInfo,
        ersDetails: ersDetails,
        cpjGatherAllData: processData,
        allCPJSignatures: cpjSignatures,
        allCPJRoutingsSummary: routingSummaries,
        allSeqERSInfo: allSequencesErsInfo,
        allSeqWeldProcs: allSequencesWeldProcedures,
        allSeqBayData: allSequencesLeadInstallRequirements,
        allAttachments: attachments,
        oqeProcessTypeData: oqeProcessTypeData,
        pmiViews: viewKeys
      };
      GenerateLeadPDF(props);
    } else {
      throw (Error("error"));
    }
  }

  function hasSufficientDataForP2() {
    let allSequenceDataThere = true;

    allSequencesErsInfo.forEach((sequenceErsInfo: SequenceErsInfo) => {
      if (!sequenceErsInfo.info) {
        allSequenceDataThere = false;
      }
    });
    allSequencesWeldProcedures.forEach((sequenceWeldProcedures: SequenceWeldProcedure) => {
      if (!sequenceWeldProcedures) {
        allSequenceDataThere = false;
      }
    });

    return allSequenceDataThere;
  }

  function hasSufficientDataForPoly() {
    let allSequenceDataThere = true;

    allSequencesErsInfo.forEach((sequenceErsInfo: SequenceErsInfo) => {
      if (!sequenceErsInfo.info) {
        allSequenceDataThere = false;
      }
    });
    allSequencesPolyInstallRequirements.forEach((sequencePolyInstallRequirements: SequencePolyInstallRequirementsData) => {
      if (!sequencePolyInstallRequirements.bayData) {
        allSequenceDataThere = false;
      }
    });

    return allSequenceDataThere;
  }

  function hasSufficientDataForLead() {
    let allSequenceDataThere = true;

    allSequencesErsInfo.forEach((sequenceErsInfo: SequenceErsInfo) => {
      if (!sequenceErsInfo.info) {
        allSequenceDataThere = false;
      }
    });
    allSequencesLeadInstallRequirements.forEach((sequenceLeadInstallRequirements: SequenceLeadInstallRequirementsData) => {
      if (!sequenceLeadInstallRequirements.bayData) {
        allSequenceDataThere = false;
      }
    });
    allSequencesWeldProcedures.forEach((sequenceWeldProcedures: SequenceWeldProcedure) => {
      if (!sequenceWeldProcedures) {
        allSequenceDataThere = false;
      }
    });

    return allSequenceDataThere;
  }

  return (
    <>
      <ThisMayTakeFewMinutes open={printReport} message={"Generating Report..."} />
    </>
  );
}
