import { AlertDialog } from "@d604/origin-ui";
import { useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { PostCpjRoutingParameters, PrintCpjCardParameters } from "../../../../model/ers/Ers";
import { getERSDetails, getERSInfo, initiateCPJJoint, postCpjRouting, printCpjCard } from "../../../../redux/actions";
import { selectERSOverallData, selectErsDetails, selectMyInfo } from "../../../../redux/selectors";
import { selectCPJSignatures } from "../../../../redux/selectors/internal/signatures";
import { DispatchType, RootState } from "../../../../redux/store";
import getProcessType from "../../../../utils/ers";
import { ERSOverallData, InitializeJointRequestParams } from "../../../../model/internal/Miscellaneous";
import axios from "axios";
import { Options } from "../../../../redux/common";

export function InitializeXREF({ ersDetails, runServices, setInitializeXREF }: any) {

  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  const cancelTokenSource = axios.CancelToken.source();

  const processType = getProcessType(ersDetails);
  const [issueJointSuccessMessage, setIssueJointSuccessMessage] = useState<string>('');
  const [issueJointErrorMessage, setIssueJointErrorMessage] = useState<string>('');
  const [error, setError] = useState<string>('');

  const userData = useSelector((state: RootState) => selectMyInfo(state)).data;

  const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref || ""))
  const cpjSignatures = useSelector((state: RootState) => selectCPJSignatures(state, xref || ""))

  const FORCE_TO_FIT: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: "NOT ISSUED",
    next_job: "FIT"
  }

  const SET_INITIALIZE_NEXTJOB: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: "REFIT",
    next_job: "REFIT"
  }

  const PRINT_CPJ_CARD: PrintCpjCardParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    action: "A"  //PrintCPJ Card
  }

  // const initializeJointPayload = {
  //   overallData: {
  //     xrefId: this.xrefId,
  //     currentRouting: null, //Handled on web service end.  Current Routing needs to be queried from the state transition table.
  //     hull: this.hull,
  //     jointNo: this.jointNumber,
  //     lastModified: null, //Timestamp handled on web service end.  Should be timestamped and persisted to DB at the very last moment.
  //     lastModifiedUser: this.userID,
  //     processType: this.processType,
  //     status: "O", //Initial Joint Record inserted should always be Open = "O"
  //     currentXrefSeq: this.currentXrefSeq
  //   },
  //   lastModifiedString: lastModifiedString,
  //   rtType: this.specialConditions.getRTType(),
  //   info: JSON.stringify(this.info)
  // };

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
    lastModifiedString: "",
    // rtType: "NOTRT",
    rtType: "",
    info: JSON.stringify(ersDetails.Info),
  }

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
        if (runServices) {

          const options: Options = {
            cancelTokenSource: cancelTokenSource,
            forceRefresh: true
          };

          console.log(ersDetails);

          //If the nextJob is JFP2 or JFP1, usually from a brand new P2 Joint after download.  Use the cpjStatus/nextJob DXC Service and force it to be NOT ISSUED/FIT to be compatible with paperlessCPJ
          if (ersDetails?.nextJob?.trim() === "JFP1" || ersDetails?.nextJob?.trim() === "JFP2") {
            const forceToFITResponse = await dispatch(postCpjRouting(options, forceToFit))

            //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
            if (forceToFITResponse.status.status !== "Success") {
              throw new Error(forceToFITResponse.data.description);
            }

          }

          const initCPJSideResponse = await dispatch(initiateCPJJoint(options, cpjInitialize))


          const printCPJResponse = await dispatch(printCpjCard(options, printCard))

          if (printCPJResponse.status.status === "Failed") {
            setIssueJointErrorMessage(printCPJResponse.status.description)
            return
          }

          const postNextJob = await dispatch(postCpjRouting(options, nextJob))

          setIssueJointSuccessMessage(`Initialize Joint (PrintCPJ Card) Completed for ${xref}`)
        }
      } catch (error) {
        setIssueJointErrorMessage("Initialized Failed")
      }
    })()

    setInitializeXREF(false)
  }, [runServices])


  function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
    if (reason !== 'backdropClick') {
    }
  }

  function handleOnSuccessClose() {
    setIssueJointSuccessMessage('')

    try {
      dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
      dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    } catch (error) {
    }
  }

  return (
    <>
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
