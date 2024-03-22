import { AlertDialog } from "@d604/origin-ui";
import { CircularProgress, Dialog, DialogContent, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { ConvertShieldingParameters, ErsDetails } from "../../../../model";
import { PostCpjRoutingParameters, PrintCpjCardParameters } from "../../../../model/ers/Ers";
import { ERSOverallData, InitializeJointRequestParams } from "../../../../model/internal/Miscellaneous";
import { convertShieldingPoly, gatherAllProcessData, getERSDetails, getERSInfo, initiateCPJJoint, postCpjRouting, printCpjCard } from "../../../../redux/actions";
import { Options } from "../../../../redux/common";
import { selectMyInfo, selectProcessData } from "../../../../redux/selectors";
import { DispatchType, RootState } from "../../../../redux/store";
import { ThisMayTakeFewMinutes } from "../../../../utils/ThisMayTakeFewMinutes";
import getProcessType from "../../../../utils/ers";
import {
  INITIAL_CPJ_ROUTING,
  JFP1,
  JFP2,
  P1_FIT,
  P1_REFIT,
  P2_FIT,
  P2_REFIT,
  PROCESS_TYPES
} from "../../../../constants/Strings";
import { allCPJ, poly } from "../../../../utils/processTypeChecks";


interface InitializeProps {
  ersDetails : ErsDetails
  initializeXREF : boolean
  setInitializeXREF : React.Dispatch<React.SetStateAction<boolean>>
}

export function InitializeXREF({ ersDetails, initializeXREF, setInitializeXREF }: InitializeProps) {

  const getProcessTypeNextJob = (processType: string, sequence: string) => {

    if(PROCESS_TYPES.P1 && sequence === "01"){
      return P1_FIT
    }
    if(PROCESS_TYPES.P1 && sequence !== "01"){
      return P1_REFIT
    }
    if(PROCESS_TYPES.P2 && sequence === "01"){
      return P2_FIT
    }
    if(PROCESS_TYPES.P2 && sequence !== "01"){
      return P2_REFIT
    }
    if(PROCESS_TYPES.POLY){
      return "PLY PRE"
    }

    return "Unknown"
  }

  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  const cancelTokenSource = axios.CancelToken.source();

  const processType = getProcessType(ersDetails);
  const [issueJointSuccessMessage, setIssueJointSuccessMessage] = useState<string>('');
  const [issueJointErrorMessage, setIssueJointErrorMessage] = useState<string>('');
  const userData = useSelector((state: RootState) => selectMyInfo(state)).data;
  const overallData = useSelector((state: RootState) => selectProcessData(state, xref || "", ersDetails.sequence || "", processType || ""))?.data
  const processTypeNextJob = getProcessTypeNextJob(processType, ersDetails.sequence) || "";

  const FORCE_TO_FIT: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: INITIAL_CPJ_ROUTING,
    next_job: P2_FIT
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
          if (ersDetails?.nextJob?.trim() === JFP1 || ersDetails?.nextJob?.trim() === JFP2) {
            const forceToFITResponse = await dispatch(postCpjRouting(options, forceToFit))

            //A Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
            if (forceToFITResponse.status.status !== "Success") {
              throw new Error(forceToFITResponse.data.description);
            }
          }

          await dispatch(initiateCPJJoint(options, cpjInitialize))

          if (poly(processType)) {
            await dispatch(convertShieldingPoly(options, convertPoly))
          }
          else if (allCPJ(processType)) {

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

    dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence));
    dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence || "", processType || ""));
  }

  return (
    <>
      <ThisMayTakeFewMinutes open={initializeXREF} message={"Initializing record..."} />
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
