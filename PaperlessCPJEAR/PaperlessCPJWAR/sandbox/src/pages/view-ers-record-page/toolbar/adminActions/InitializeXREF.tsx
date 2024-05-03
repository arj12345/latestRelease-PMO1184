import { AlertDialog } from "@d604/origin-ui";
import { CircularProgress, Dialog, DialogContent, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { ConvertShieldingParameters, ErsDetails } from "../../../../model";
import { PostCpjRoutingParameters, PrintCpjCardParameters } from "../../../../model/ers/Ers";
import { ERSOverallData, InitializeJointRequestParams } from "../../../../model/internal/Miscellaneous";
import {
  convertShieldingLead,
  convertShieldingPoly,
  gatherAllProcessData,
  getERSDetails,
  getERSInfo,
  initiateCPJJoint,
  postCpjRouting,
  printCpjCard
} from "../../../../redux/actions";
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
  P2_REFIT, POLY_PRE,
  PROCESS_TYPES
} from "../../../../constants/Strings";
import { allCPJ, poly } from "../../../../utils/processTypeChecks";
import {getProcessTypeNextJob} from "../../signatures/utils";


interface InitializeProps {
  ersDetails : ErsDetails
  initializeXREF : boolean
  setInitializeXREF : React.Dispatch<React.SetStateAction<boolean>>
}

export function InitializeXREF({ ersDetails, initializeXREF, setInitializeXREF }: InitializeProps) {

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

  const CONVERT_POLY_OR_LEAD: ConvertShieldingParameters = {
    xref: ersDetails.xref,
    revert: false
  }

  useEffect(() => {
    return () => {
      cancelTokenSource.cancel();
    }
  }, []);

  useEffect(() => {
    (async () => {
      const options: Options = {
        cancelTokenSource: cancelTokenSource,
        forceRefresh: true
      };
      try {
        if (initializeXREF) {

          let successMessage = `Initialize completed for ${xref} (${processType})`

          //If the nextJob is JFP2 or JFP1, usually from a brand new P2 Joint after download.  Use the cpjStatus/nextJob DXC Service and force it to be NOT ISSUED/FIT to be compatible with paperlessCPJ
          if (ersDetails?.nextJob?.trim() === JFP1 || ersDetails?.nextJob?.trim() === JFP2) {
            const forceToFITResponse = await dispatch(postCpjRouting(options, FORCE_TO_FIT, processType))

            //A Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
            if (forceToFITResponse.status.status !== "Success") {
              throw new Error(forceToFITResponse.data.description);
            }
          }

          await dispatch(initiateCPJJoint(options, DEFAULT_CPJ_INITIALIZE))

          CONVERT_POLY_OR_LEAD.revert = false

          if (poly(processType) && ersDetails.sequence === '01') {
            await dispatch(convertShieldingPoly(options, CONVERT_POLY_OR_LEAD))
          }
          else if (poly(processType) && ersDetails.sequence === '01') {
            await dispatch(convertShieldingLead(options, CONVERT_POLY_OR_LEAD))
          }
          else if (allCPJ(processType)) {

            successMessage = `Initialize joint (PrintCPJ Card) completed for ${xref} (${processType})`

            const printCPJResponse = await dispatch(printCpjCard(options, PRINT_CPJ_CARD))

            if (printCPJResponse.status.status === "Failed") {
              setIssueJointErrorMessage(printCPJResponse.status.description)
              return
            }
          }

          await dispatch(postCpjRouting(options, SET_INITIALIZE_NEXTJOB, processType))
          setIssueJointSuccessMessage(successMessage)
        }
      } catch (error) {
        setIssueJointErrorMessage(`Initialized failed for ${xref} (${processType})`)
        setInitializeXREF(false)

        CONVERT_POLY_OR_LEAD.revert = true

        // if the initialize service failed and we are on seq 1 we want to convert back to 3 desktop routings
        if (poly(processType) && ersDetails.sequence === '01') {
          await dispatch(convertShieldingPoly(options, CONVERT_POLY_OR_LEAD))
        }
        else if (poly(processType) && ersDetails.sequence === '01') {
          await dispatch(convertShieldingLead(options, CONVERT_POLY_OR_LEAD))
        }
      }
    })()

    // setInitializeXREF(false)
  }, [initializeXREF])

  function handleOnSuccessClose() {
    setIssueJointSuccessMessage('')
    setInitializeXREF(false)

    dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence));
    if (processType !== PROCESS_TYPES.OTHER) {
      dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence || "", processType || ""));
    }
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
