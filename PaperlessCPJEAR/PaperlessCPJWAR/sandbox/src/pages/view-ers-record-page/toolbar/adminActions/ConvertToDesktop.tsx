import { AlertDialog } from "@d604/origin-ui";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { ConvertShieldingParameters, ErsDetails } from "../../../../model";
import { PostCpjRoutingParameters } from "../../../../model/ers/Ers";
import { convertShieldingLead, convertShieldingPoly, deletePPLSRecords, gatherAllProcessData, getERSDetails, getERSInfo, postCpjRouting } from "../../../../redux/actions";
import { Options } from "../../../../redux/common";
import { DispatchType } from "../../../../redux/store";
import { ThisMayTakeFewMinutes } from "../../../../utils/ThisMayTakeFewMinutes";
import getProcessType, { allLEADTypes } from "../../../../utils/ers";
import { INITIAL_CPJ_ROUTING, JFP1, JFP2, PROCESS_TYPES } from "../../../../constants/Strings";
import { poly } from "../../../../utils/processTypeChecks";

interface ConvertToDesktopProps {
  ersDetails: ErsDetails
  open: boolean
  setConvertToDesktop: React.Dispatch<React.SetStateAction<boolean>>
}

const getProcessTypeNextJob = (processType: string) => {

  switch (processType) {
    case PROCESS_TYPES.P1:
      return JFP1
    case PROCESS_TYPES.P2:
      return JFP2
    case PROCESS_TYPES.POLY:
      return "NONWELD"
    default:
      return ""
  }
}

export function ConvertToDesktop({ ersDetails, open, setConvertToDesktop }: ConvertToDesktopProps) {

  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  const cancelTokenSource = axios.CancelToken.source();

  const processType = getProcessType(ersDetails);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const processTypeNextJob = getProcessTypeNextJob(processType) || "";


  const SET_INITIALIZE_NEXTJOB: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: INITIAL_CPJ_ROUTING,
    next_job: processTypeNextJob
  }

  const CONVERT_POLY_OR_LEAD: ConvertShieldingParameters = {
    xref: ersDetails.xref,
    revert: true
  }

  const [nextJob] = useState<PostCpjRoutingParameters>(SET_INITIALIZE_NEXTJOB);
  const [convertPoly] = useState<ConvertShieldingParameters>(CONVERT_POLY_OR_LEAD);
  const [convertLead] = useState<ConvertShieldingParameters>(CONVERT_POLY_OR_LEAD);

  useEffect(() => {
    return () => {
      cancelTokenSource.cancel();
    }
  }, []);


  const executeConvertToDesktop = async () => {
    setIsConverting(true);
    const options: Options = {
      cancelTokenSource: cancelTokenSource,
      forceRefresh: true
    };

    try {
      if (poly(processType)) {
        await dispatch(convertShieldingPoly(options, convertPoly))
      }
      else if (allLEADTypes(processType)) {
        await dispatch(convertShieldingLead(options, convertLead))
      }

      await dispatch(postCpjRouting(options, nextJob, processType))
      await dispatch(deletePPLSRecords(options, xref || "", ersDetails.sequence, processType))
      setIsConverting(false);
      setSuccessMessage(`${xref} (${processType}) has been converted back to Desktop`)
    } catch (error) {
      setIsConverting(false);
      setErrorMessage(`${xref} (${processType}) convert Desktop failed.`)
    }

    setIsConverting(false);
    setConvertToDesktop(false)
  }

  function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
    if (reason !== 'backdropClick') {
      setConvertToDesktop(false)
    }
  }

  function handleOnSuccessClose() {
    setSuccessMessage('')

    dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence));
    if (processType !== PROCESS_TYPES.OTHER) {
      dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence || "", processType || ""));
    }
  }

  return (
    <>
      <ThisMayTakeFewMinutes open={isConverting} message={"Converting record..."} />
      <AlertDialog
        variant="warning"
        title="Convert to Desktop?"
        message={`This will change the Next Job to ${processTypeNextJob} and the status to NOT ISSUED`}
        open={open}
        onClose={() => setErrorMessage('')}
        action="Cancel"
        secondaryAction="Convert"
        onAction={handleCancelClick}
        onSecondaryAction={executeConvertToDesktop}
      />
      <AlertDialog
        variant="error"
        title="Error!"
        message={errorMessage}
        open={!!errorMessage}
        onClose={() => setErrorMessage('')}
      />
      <AlertDialog
        variant="success"
        title="Success!"
        message={successMessage}
        open={!!successMessage}
        onClose={handleOnSuccessClose}
      />
    </>
  );
}
