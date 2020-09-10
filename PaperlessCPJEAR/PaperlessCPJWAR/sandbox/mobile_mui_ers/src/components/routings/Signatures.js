import { Typography } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowSignaturesTable from "./PrepAndShowSignaturesTable";
import axios from "axios";

const Signatures = ({
  xref,
  xrefSequence,
  processType,
  currentRouting,
  cpjSignatures
}) => {
  let signatureCount = 0;

  // console.log("Signatures: " + cpjSignatures);

  if (cpjSignatures) {
    // signatures = ebGatherAllData.signatures;
    console.log(cpjSignatures);
    signatureCount = cpjSignatures ? cpjSignatures.length : 0;
  }
  const title = `${processType} Signatures (${signatureCount})  \u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0 Current Routing: ${currentRouting}`;

  return (
    <>
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
          <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>
        </ExpansionPanelSummary>
        {cpjSignatures ? (
          <PrepAndShowSignaturesTable signatures={cpjSignatures} />
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default Signatures;
