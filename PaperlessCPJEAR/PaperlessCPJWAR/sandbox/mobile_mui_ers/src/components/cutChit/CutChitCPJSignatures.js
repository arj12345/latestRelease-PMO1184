import { Typography } from "@material-ui/core";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowCutChitCPJSignaturesTable from "./PrepAndShowCutChitCPJSignaturesTable";
import axios from "axios";
import { MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants";
import Tooltip from "@material-ui/core/Tooltip";

const CutChitCPJSignatures = ({ xref, xrefSequence, processType, updateRecordToPrev, clearUnnecessaryRecords, signatures, setSignatures, setFullListOfRecords }) => {
  CutChitCPJSignatures
  let signatureCount = 0;

  React.useEffect(() => {
    setSignatures
    getSignatures();
  }, []);

  const getSignatures = () => {
    const url = `getSignaturesForCutChit/${xref}/${xrefSequence}/${processType}`;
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

  const title = `${processType} Signatures`;

  return (
    <>
      <Accordion defaultExpanded style={{ marginTop: "10px" }}>
        <AccordionSummary expandIcon={
          <Tooltip title="Hide/Show" placement="bottom">
            <ExpandMoreIcon />
          </Tooltip>
        }>
          <Typography variant="h6"> {title}</Typography>
        </AccordionSummary>
        {signatures && <PrepAndShowCutChitCPJSignaturesTable signatures={signatures} updateRecordToPrev={updateRecordToPrev} clearUnnecessaryRecords={clearUnnecessaryRecords} setFullListOfRecords={setFullListOfRecords} />}
      </Accordion>
    </>
  );
};

export default CutChitCPJSignatures;
