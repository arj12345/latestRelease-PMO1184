import { Typography } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import PrepAndShowAdminUpdateReworkTable from "./PrepAndShowAdminUpdateReworkTable";
import axios from "axios";
import {MOBILE_ERS_BASE} from "../../Constants";

const AdminUpdateReworkSignatures = ({ xref, xrefSequence, processType, updateRecordToKick, updateRecordToPrev, updateRecordToOpen, clearUnnecessaryRecords, kickedRecords, recordToOpen, setFullListOfRecords, previousSeq, previousSeqSummary, highestWeldID, setHighestWeldID}) => {

  let signatureCount = 0;
  const [signatures, setSignatures] = React.useState(null);

 // Similar to componentDidMount and componentDidUpdate:
 React.useEffect(() => {setSignatures
  getSignatures();
}, []);

const getSignatures = () => {
  const url = `getSignaturesForRework/${xref}/${xrefSequence}`;
  // const url = `getSignatures/9BPQU/01`;

  loadWebServiceCall(url);
};
             
const loadWebServiceCall = url => {
  const wsURL = `${MOBILE_ERS_BASE}/${url}`;

  //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
  const user = "weblogic";
  const pwd = "welcome1";

  axios
    .get(wsURL, {
      auth: {
        username: user,
        password: pwd
      }
    })
    .then(response => {
      const res = response.data.data;

      setSignatures(res);

    })
    .catch(function(error) {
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
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
          {/* <CallSplitIcon style={{ marginRight: "10px" }} /> */}
          <Typography variant="h6"> {title}</Typography>
        </ExpansionPanelSummary>
        {signatures ? (
        <PrepAndShowAdminUpdateReworkTable signatures={signatures} updateRecordToKick={updateRecordToKick} updateRecordToPrev={updateRecordToPrev} updateRecordToOpen={updateRecordToOpen} clearUnnecessaryRecords={clearUnnecessaryRecords} kickedRecords={kickedRecords} recordToOpen={recordToOpen} setFullListOfRecords={setFullListOfRecords} previousSeq={previousSeq} previousSeqSummary={previousSeqSummary} highestWeldID={highestWeldID} setHighestWeldID={setHighestWeldID}/>
        ) : null}
      </ExpansionPanel>
    </>
  );
};

export default AdminUpdateReworkSignatures;
