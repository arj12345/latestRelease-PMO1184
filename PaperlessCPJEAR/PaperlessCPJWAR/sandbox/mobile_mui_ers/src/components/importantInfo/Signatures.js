import { Typography } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowSignaturesTable from "./PrepAndShowSignaturesTable";

const Signatures = ({ ebGatherAllData, currentRouting }) => {

  let signatureCount = 0;
  let signatures = null;

  if (ebGatherAllData) {
    signatures = ebGatherAllData.signatures;
    console.log(signatures);
    signatureCount = signatures ? signatures.length : 0;
  }
  const title = `CPJ Signatures (${signatureCount})  \u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0 Current Routing: ${currentRouting}`;

  return (
    <>
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
          <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>
        </ExpansionPanelSummary>
        {signatures ? (
          <PrepAndShowSignaturesTable signatures={signatures} />
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default Signatures;
