import { AlertDialog } from "@d604/origin-ui";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Options } from "../../../../redux/common";
import { useParams } from "react-router-dom";
import { PostCpjRoutingParameters } from "../../../../model/ers/Ers";
import { deletePPLSRecords, getERSDetails, getERSInfo, postCpjRouting } from "../../../../redux/actions";
import { DispatchType } from "../../../../redux/store";
import getProcessType from "../../../../utils/ers";
import axios from "axios";

const getProcessTypeNextJob = (ersDetails: any) => {

  let nextJob;

  if (ersDetails.Info.ic1 === "P1") {
    nextJob = "JFP1"
  }
  else if (ersDetails.Info.ic1 === "P2") {
    nextJob = "JFP2"
  }
  return nextJob;
}

export function ConvertToDesktop({ ersDetails, open, setConvertToDesktop }: any) {

  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  const cancelTokenSource = axios.CancelToken.source();

  const processType = getProcessType(ersDetails);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const processTypeNextJob = getProcessTypeNextJob(ersDetails) || "";

  const SET_INITIALIZE_NEXTJOB: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: "NOT ISSUED",
    next_job: processTypeNextJob
  }

  const [nextJob] = useState<PostCpjRoutingParameters>(SET_INITIALIZE_NEXTJOB);

  useEffect(() => {
    return () => {
      cancelTokenSource.cancel();
    }
  }, []);


  const executeConvertToDesktop = async () => {
    const options: Options = {
      cancelTokenSource: cancelTokenSource,
      forceRefresh: true
    };

    try {
      await dispatch(postCpjRouting(options, nextJob))
      await dispatch(deletePPLSRecords(options, xref || "", ersDetails.sequence, processType))
      setSuccessMessage(`${xref} has been converted back to Desktop`)
    } catch (error) {
      setErrorMessage(`${xref} Desktop Converted back to NOT ISSUED, JFP2`)
    }

    setConvertToDesktop(false)
  }

  function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
    if (reason !== 'backdropClick') {
      setConvertToDesktop(false)
    }
  }

  function handleOnSuccessClose() {
    setSuccessMessage('')

    try {
      dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
      dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    } catch (error) {
    }
  }

  return (
    <>
      <AlertDialog
        variant="warning"
        title="Convert To Desktop"
        message={`This will change the Next Job to ${processTypeNextJob} and the status to NOT ISSUED`}
        open={open}
        onClose={() => setErrorMessage('')}
        action="Cancel"
        secondaryAction="Submit"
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
