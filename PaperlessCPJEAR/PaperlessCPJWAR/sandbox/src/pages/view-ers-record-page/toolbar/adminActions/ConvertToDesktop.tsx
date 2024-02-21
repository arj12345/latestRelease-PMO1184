import { AlertDialog } from "@d604/origin-ui";
import { CircularProgress, Dialog, DialogContent, DialogTitle, Grid } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { ConvertShieldingParameters } from "../../../../model";
import { PostCpjRoutingParameters } from "../../../../model/ers/Ers";
import { convertShieldingPoly, deletePPLSRecords, gatherAllProcessData, getERSDetails, getERSInfo, postCpjRouting } from "../../../../redux/actions";
import { Options } from "../../../../redux/common";
import { DispatchType } from "../../../../redux/store";
import getProcessType from "../../../../utils/ers";

const getProcessTypeNextJob = (processType: string) => {

  switch (processType) {
    case "P1":
      return "JFP1"
    case "P2":
      return "JFP2"
    case "POLY":
      return "NONWELD"
    default:
      return "Unknown"
  }
}

export function ConvertToDesktop({ ersDetails, open, setConvertToDesktop }: any) {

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
    cpj_status: "NOT ISSUED",
    next_job: processTypeNextJob
  }

  const CONVERT_POLY: ConvertShieldingParameters = {
    xref: ersDetails.xref,
    revert: true
  }

  const [nextJob] = useState<PostCpjRoutingParameters>(SET_INITIALIZE_NEXTJOB);
  const [convertPoly] = useState<ConvertShieldingParameters>(CONVERT_POLY);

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
      // if (processType === "P1" || processType === "P2") {
      // }

      if (processType === "POLY") {
        await dispatch(convertShieldingPoly(options, convertPoly))
      }

      await dispatch(postCpjRouting(options, nextJob))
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

    try {
      dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
      dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
      dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence || "", processType || ""));
    } catch (error) {
    }
  }

  return (
    <>
      <Dialog open={isConverting}>
        <Grid container>
          <Grid item>
            <DialogContent><CircularProgress color="primary" /></DialogContent>
          </Grid>
          <Grid item>
            <DialogTitle>Converting record...</DialogTitle>
            <DialogContent>This may take a few minutes.</DialogContent>
          </Grid>
        </Grid>
      </Dialog>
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
