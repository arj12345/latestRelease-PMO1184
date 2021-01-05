import { Typography } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowCutChitRoutingsTable from "./PrepAndShowCutChitRoutingsTable";

const CutChitRoutings = ({
  routings,
  updateRecordToKick,
  updateRecordToPrev,
  updateRecordToOpen,
  clearUnnecessaryRecords
}) => {
  const routingsLength = routings ? routings.length : 0;

  const title = "Routings (" + routingsLength + ")";

  const routingsTableHeader = [
    "Operation",
    "Status",
    "Date Completed",
    "Badge",
    "Name",
    "Non Weld Ind",
    "Reject Doc",
    "Additional Requirements",
    "Objective Quality Evidence (OQE)"
  ];

  return (
    <>
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
          {/* <CallSplitIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography> */}
        </ExpansionPanelSummary>
        {routings ? (
          <PrepAndShowCutChitRoutingsTable
            routings={routings}
            updateRecordToKick={updateRecordToKick}
            updateRecordToPrev={updateRecordToPrev}
            updateRecordToOpen={updateRecordToOpen}
            clearUnnecessaryRecords={clearUnnecessaryRecords}
          />
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default CutChitRoutings;
