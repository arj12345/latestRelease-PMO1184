import { AlertDialog } from "@d604/origin-ui";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import getProcessType from "../utils/ers";
import { Options } from "../redux/common";
import { ThisMayTakeFewMinutes } from "../utils/ThisMayTakeFewMinutes";
import { ErsDetails } from "../model";
import { DispatchType } from "../redux/store";
// import { Options } from "../../../../redux/common";
// import { DispatchType } from "../../../../redux/store";
// import getProcessType from "../../../../utils/ers";
// import { INITIAL_CPJ_ROUTING, JFP1, JFP2, PROCESS_TYPES } from "../../../../constants/Strings";
// import { poly } from "../../../../utils/processTypeChecks";

interface PrintPDFReportProps {
  ersDetails: ErsDetails
  printReport: boolean
  setPrintReport: React.Dispatch<React.SetStateAction<boolean>>
}

export function PrintPDFReport({printReport, ersDetails, setPrintReport }: PrintPDFReportProps) {

  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  const cancelTokenSource = axios.CancelToken.source();

  const processType = getProcessType(ersDetails);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [printPDF, setPrintPDF] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      cancelTokenSource.cancel();
    }
  }, []);


  const executePrintPDFReport = async () => {
    setPrintPDF(true);
    const options: Options = {
      cancelTokenSource: cancelTokenSource,
      forceRefresh: true
    };

    try {
      setPrintPDF(false);
      setSuccessMessage(`${xref} (${processType}) pdf opened.`)
    } catch (error) {
      setPrintPDF(false);
      setErrorMessage(`${xref} (${processType}) pdf failed.`)
    }

    setPrintPDF(false);
    setPrintReport(false)
  }

  function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
    if (reason !== 'backdropClick') {
      setPrintReport(false)
    }
  }

  function handleOnSuccessClose() {
    setSuccessMessage('')

    // dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    // dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence));
    // dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", ersDetails.sequence || "", processType || ""));
  }

  return (
    <>
      <ThisMayTakeFewMinutes open={printPDF} message={"Printing PDF..."} />
      <AlertDialog
        variant="warning"
        title="Paperless ERS Report?"
        message={`Open the PDF report in a new window?`}
        open={printReport}
        onClose={() => setErrorMessage('')}
        action="Cancel"
        secondaryAction="Print"
        onAction={handleCancelClick}
        onSecondaryAction={executePrintPDFReport}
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
