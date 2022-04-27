import { Checkbox, Box, Grid, Typography } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Tooltip from "@material-ui/core/Tooltip";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import AssignmentOutlinedIcon from '@material-ui/icons/AssignmentOutlined';
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowSignaturesTable from "./PrepAndShowSignaturesTable";



const Signatures = ({
  processType,
  currentRouting,
  cpjSignatures
}) => {
  let signatureCount = 0;

  const [tableCount, setTableCount] = React.useState(signatureCount); //Open the Dialog when it is called.
  const [signaturesShown, setSignaturesShown] = React.useState(cpjSignatures); //Open the Dialog when it is called.
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    setSignaturesShown(cpjSignatures);
  }, [cpjSignatures]);

  React.useEffect(() => {
    setChecked(false);
  }, []);

  const toggleKickFilter = () => {
    let signaturesKicksFiltered;

    const checkToggle = !checked;

    setChecked(checkToggle);
    if (checkToggle) {
      signaturesKicksFiltered = cpjSignatures.filter(sig => ((sig.signature.signType === "S" || sig.signature.signType === "P") && sig.signature.kicked !== "K"));
    }
    else {
      signaturesKicksFiltered = cpjSignatures;
    }

    setSignaturesShown(signaturesKicksFiltered);
  }
  // console.log("Signatures: " + cpjSignatures);

  if (signaturesShown) {
    // signatures = ebGatherAllData.signatures;
    // console.log(cpjSignatures);
    signatureCount = signaturesShown ? signaturesShown.length : 0;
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
          <AssignmentOutlinedIcon style={{ marginRight: "10px" }}/>
          <Typography variant="h6"> {title}</Typography><Typography variant="h6" style={{ fontSize: "1rem", color: "#7F8C8D", textAlign: "center", verticalAlign: 'center' }}>{titleRouting}</Typography>
        </ExpansionPanelSummary>
        <Tooltip title={checked ? "Show All" : "Hide Kicks"} placement="bottom">
          <Checkbox
            checked={checked}
            onChange={toggleKickFilter}
            color="default"
          />
        </Tooltip>
        {signaturesShown ? (
          <PrepAndShowSignaturesTable signatures={signaturesShown} setTableCount={setTableCount} />
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default Signatures;
