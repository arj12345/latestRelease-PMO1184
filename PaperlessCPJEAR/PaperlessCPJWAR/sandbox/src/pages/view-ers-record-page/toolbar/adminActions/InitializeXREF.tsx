import { AlertDialog } from "@d604/origin-ui";
import { CircularProgress, Dialog, DialogContent, DialogTitle, Grid } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { ConvertShieldingParameters } from "../../../../model";
import { PostCpjRoutingParameters, PrintCpjCardParameters } from "../../../../model/ers/Ers";
import { ERSOverallData, InitializeJointRequestParams } from "../../../../model/internal/Miscellaneous";
import { convertShieldingPoly, gatherAllProcessData, getERSDetails, getERSInfo, initiateCPJJoint, postCpjRouting, printCpjCard } from "../../../../redux/actions";
import { Options } from "../../../../redux/common";
import { selectMyInfo, selectProcessData } from "../../../../redux/selectors";
import { DispatchType, RootState } from "../../../../redux/store";
import getProcessType from "../../../../utils/ers";

export function InitializeXREF({ ersDetails, initializeXREF, setInitializeXREF }: any) {

  const getProcessTypeNextJob = (processType: string) => {

    switch (processType) {
      case "P1":
        return "REFIT"
      case "P2":
        return "REFIT"
      case "POLY":
        return "PLY PRE"
      default:
        return "Unknown"
    }
  }

  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  const cancelTokenSource = axios.CancelToken.source();

  const processType = getProcessType(ersDetails);
  const [issueJointSuccessMessage, setIssueJointSuccessMessage] = useState<string>('');
  const [issueJointErrorMessage, setIssueJointErrorMessage] = useState<string>('');
  const userData = useSelector((state: RootState) => selectMyInfo(state)).data;
  const overallData = useSelector((state: RootState) => selectProcessData(state, xref || "", ersDetails.sequence || "", processType || ""))?.data
  const processTypeNextJob = getProcessTypeNextJob(processType) || "";

  const FORCE_TO_FIT: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: "NOT ISSUED",
    next_job: "FIT"
  }

  const SET_INITIALIZE_NEXTJOB: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: processTypeNextJob,
    next_job: processTypeNextJob
  }

  const PRINT_CPJ_CARD: PrintCpjCardParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    action: "A"  //PrintCPJ Card
  }

  const DEFAULT_RECORD: ERSOverallData = {
    xrefId: ersDetails.xref,
    currentRouting: null,
    hull: ersDetails.hull,
    jointNo: ersDetails.jointNum,
    lastModified: null,
    lastModifiedUser: userData?.surname || "",
    processType: processType,
    status: "O",
    currentXrefSeq: ersDetails.sequence
  }

  const DEFAULT_CPJ_INITIALIZE: InitializeJointRequestParams = {
    overallData: DEFAULT_RECORD,
    lastModifiedString: overallData?.overallData?.[0]?.lastModified,
    rtType: "",
    info: JSON.stringify(ersDetails.Info),
  }

  const CONVERT_POLY: ConvertShieldingParameters = {
    xref: ersDetails.xref,
    revert: false
  }

  const [convertPoly] = useState<ConvertShieldingParameters>(CONVERT_POLY);

  const [forceToFit] = useState<PostCpjRoutingParameters>(FORCE_TO_FIT);
  const [cpjInitialize] = useState<InitializeJointRequestParams>(DEFAULT_CPJ_INITIALIZE);
  const [nextJob] = useState<PostCpjRoutingParameters>(SET_INITIALIZE_NEXTJOB);
  const [printCard] = useState<PrintCpjCardParameters>(PRINT_CPJ_CARD);

  useEffect(() => {
    return () => {
      cancelTokenSource.cancel();
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        if (initializeXREF) {

          let successMessage = `Initialize completed for ${xref} (${processType})`

          const options: Options = {
            cancelTokenSource: cancelTokenSource,
            forceRefresh: true
          };

          //If the nextJob is JFP2 or JFP1, usually from a brand new P2 Joint after download.  Use the cpjStatus/nextJob DXC Service and force it to be NOT ISSUED/FIT to be compatible with paperlessCPJ
          if (ersDetails?.nextJob?.trim() === "JFP1" || ersDetails?.nextJob?.trim() === "JFP2") {
            const forceToFITResponse = await dispatch(postCpjRouting(options, forceToFit))

            //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
            if (forceToFITResponse.status.status !== "Success") {
              throw new Error(forceToFITResponse.data.description);
            }
          }

          await dispatch(initiateCPJJoint(options, cpjInitialize))

          if (processType === "POLY") {
            await dispatch(convertShieldingPoly(options, convertPoly))
          }
          else if (processType === "P1" || processType === "P2") {

            successMessage = `Initialize joint (PrintCPJ Card) completed for ${xref} (${processType})`

            const printCPJResponse = await dispatch(printCpjCard(options, printCard))

            if (printCPJResponse.status.status === "Failed") {
              setIssueJointErrorMessage(printCPJResponse.status.description)
              return
            }
          }

          await dispatch(postCpjRouting(options, nextJob))
          setIssueJointSuccessMessage(successMessage)
        }
      } catch (error) {
        setIssueJointErrorMessage(`Initialized failed for ${xref} (${processType})`)
        setInitializeXREF(false)
      }
    })()

    // setInitializeXREF(false)
  }, [initializeXREF])

  function handleOnSuccessClose() {
    setIssueJointSuccessMessage('')
    setInitializeXREF(false)

    try {
      dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
      dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
      dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence || "", processType || ""));
    } catch (error) {
    }
  }

  return (
    <>
      <Dialog open={initializeXREF}>
        <Grid container>
          <Grid item>
            <DialogContent><CircularProgress color="primary" /></DialogContent>
          </Grid>
          <Grid item>
            <DialogTitle>Initializing record...</DialogTitle>
            <DialogContent>This may take a few minutes.</DialogContent>
          </Grid>
        </Grid>
      </Dialog>
      <AlertDialog
        variant="error"
        title="Error!"
        message={issueJointErrorMessage}
        open={!!issueJointErrorMessage}
        onClose={() => setIssueJointErrorMessage('')} />
      <AlertDialog
        variant="success"
        title="Success!"
        message={issueJointSuccessMessage}
        open={!!issueJointSuccessMessage}
        onClose={handleOnSuccessClose} />
    </>
  );
}
