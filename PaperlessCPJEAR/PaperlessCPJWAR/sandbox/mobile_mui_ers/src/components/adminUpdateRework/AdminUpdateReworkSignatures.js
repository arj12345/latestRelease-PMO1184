import { Typography } from "@material-ui/core";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowAdminUpdateReworkTable from "./PrepAndShowAdminUpdateReworkTable";
import axios from "axios";
import { MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants";
import Tooltip from "@material-ui/core/Tooltip";

const AdminUpdateReworkSignatures = ({ xref, xrefSequence, processType, updateRecordToKick, updateRecordToPrev, updateRecordToOpen, clearUnnecessaryRecords, kickedRecords, recordToOpen, setFullListOfRecords, previousSeq, previousSeqSummary, highestWeldID, setHighestWeldID }) => {

  let signatureCount = 0;
  const [signatures, setSignatures] = React.useState(null);

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    setSignatures
    getSignatures();
  }, []);

  const getSignatures = () => {
    const url = `getSignaturesForRework/${xref}/${xrefSequence}/${processType}`;
    // const url = `getSignatures/9BPQU/01`;

    loadWebServiceCall(url);
  };

  const loadWebServiceCall = url => {
    const wsURL = `${MOBILE_ERS_BASE}/${url}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;

        setSignatures(res);

      })
      .catch(function (error) {
        console.log(error);
      });
  };


  // if (signatures) {
  //   // signatures = ebGatherAllData.signatures;
  //   // console.log(signatures);
  //   signatureCount = signatures ? signatures.length : 0;
  // }
  // const title = `${processType} Signatures (${signatureCount})`;

  const title = `${processType} Signatures`;

  return (
    <>
      <Accordion defaultExpanded style={{ marginTop: "10px" }}>
        <AccordionSummary expandIcon={
          <Tooltip title="Hide/Show" placement="bottom">
            <ExpandMoreIcon />
          </Tooltip>
        }>
          {/* <CallSplitIcon style={{ marginRight: "10px" }} /> */}
          <Typography variant="h6"> {title}</Typography>
        </AccordionSummary>
        {signatures ? (
          <PrepAndShowAdminUpdateReworkTable signatures={signatures} updateRecordToKick={updateRecordToKick} updateRecordToPrev={updateRecordToPrev} updateRecordToOpen={updateRecordToOpen} clearUnnecessaryRecords={clearUnnecessaryRecords} kickedRecords={kickedRecords} recordToOpen={recordToOpen} setFullListOfRecords={setFullListOfRecords} previousSeq={previousSeq} previousSeqSummary={previousSeqSummary} highestWeldID={highestWeldID} setHighestWeldID={setHighestWeldID} />
        ) : null}
      </Accordion>
    </>
  );
};

export default AdminUpdateReworkSignatures;
