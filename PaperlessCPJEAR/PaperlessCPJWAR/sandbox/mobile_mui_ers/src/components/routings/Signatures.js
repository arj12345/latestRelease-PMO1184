import { Typography } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowSignaturesTable from "./PrepAndShowSignaturesTable";
import Tooltip from "@material-ui/core/Tooltip";

const Signatures = ({
  processType,
  currentRouting,
  cpjSignatures
}) => {
  let signatureCount = 0;

  const [tableCount, setTableCount] = React.useState(signatureCount); //Open the Dialog when it is called.

  // console.log("Signatures: " + cpjSignatures);

  if (cpjSignatures) {
    // signatures = ebGatherAllData.signatures;
    // console.log(cpjSignatures);
    signatureCount = cpjSignatures ? cpjSignatures.length : 0;
  }
  const title = `${processType} Signatures (${tableCount})  \u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0`;
  const titleRouting = `Current Routing: ${currentRouting}`
  return (
    <>
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary expandIcon={
          <Tooltip title="Hide/Show" placement="bottom">
            <ExpandMoreIcon />
          </Tooltip>
        }>
          <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography><Typography variant="h6" style={{ fontSize: "1rem", color: "#7F8C8D", textAlign: "center", verticalAlign: 'center' }}>{titleRouting}</Typography>
        </ExpansionPanelSummary>
        {cpjSignatures ? (
          <PrepAndShowSignaturesTable signatures={cpjSignatures} setTableCount={setTableCount} />
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default Signatures;
