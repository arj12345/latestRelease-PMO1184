import Fab from "@material-ui/core/Fab";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import PrintIcon from "@material-ui/icons/Print";
import React from "react";
import notify, { ERROR } from "../../components/alerts/notifier";
import CPJJoint from "../customShared/CPJJoint";
import ConfirmOpenPDF from "./ConfirmOpenPDF";
import { JFP2, P2, POLY, MOBILE_ERS_BASE, CREDS_LOCAL } from '../../Constants';
import axios from "axios";

const useStyles = makeStyles(theme => ({
  spacing: {
    position: "fixed",
    bottom: theme.spacing(20),
    right: theme.spacing(2)
  },
  fab: {
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad"
    }
  }
}));

const getAllThicknessSummaryData = (xref, sequence, setAllThicknessSummaryData) => {
  const url = `${MOBILE_ERS_BASE}/getAllThicknessSummarys/${xref}/${sequence}`;
  debugger
  axios
    .get(url, CREDS_LOCAL)
    .then(response => {
      setAllThicknessSummaryData(response.data.data);
    })
    .catch(function (error) {
      console.log(error);
    });
};

//Async function to get Information as well as Weld Procedures for all xref sequences.  Puts the data into JSON ready arrays which the 
//  PDF Report then can use.  There is currently no individual service to get All data for all sequences.  Drop 2 or in the future this should be
//  revisited.  Potential LDAP issues if we spam the server with too many service calls at the same time.  e.g.  6 Sequences would require 6 separate ERS service calls to piece the data together!
const getDataForReport = async (xref, sequence, processType, allSequences, allSeqERSInfo, setAllSeqERSInfo, allSeqWeldProcs, setAllSeqWeldProcs, setAllThicknessSummaryData) => {

  setAllSeqERSInfo([]);
  setAllSeqWeldProcs([]);

  const joint = new CPJJoint(xref);

  await joint.getAllERSInformation(allSequences, allSeqERSInfo, setAllSeqERSInfo)

  await joint.getAllWeldProcedures(allSequences, allSeqWeldProcs, setAllSeqWeldProcs)

  await getAllThicknessSummaryData(xref, sequence, setAllThicknessSummaryData)

  return await "Success";
};

const handleClickOpen = (
  xref,
  sequence,
  processType,
  extraDetails,
  allCPJSignatures,
  allCPJRoutingsSummary,
  allSequences,
  allSeqERSInfo,
  setAllSeqERSInfo,
  allSeqWeldProcs,
  setAllSeqWeldProcs,
  setAllThicknessSummaryData,
  setOpenPDFDialog
) => {


  getDataForReport(xref, sequence, processType, allSequences, allSeqERSInfo, setAllSeqERSInfo, allSeqWeldProcs, setAllSeqWeldProcs, setAllThicknessSummaryData).then((response) => {

    if (response === "Success") {

      if (!allCPJSignatures || !allCPJRoutingsSummary) {
        notify("The CPJ Signatures and CPJ Routings Summary Data is not ready.", ERROR);
      }
      else if (!extraDetails) {
        notify("Error with Extra Details", ERROR)
      }
      else {
        setOpenPDFDialog(true);
      }
    }
    else {
      notify("There was a problem getting inforomation and weld procedure data. Try again later.", ERROR)
    }
  }
  )

};

//ERS get all info function will need a list of all sequences for this xref.  Generate and set array of sequences.
const generateAllXREFSequenceArray = (defaultSequence) => {

  const seqArray = [];

  let currentSeq = parseInt(defaultSequence);

  if (currentSeq > 0) {
    currentSeq ? (seqArray.push(currentSeq)) : null;  //Add default seq to array first.
    while (--currentSeq) {  //Decrement and add sequences until none left
      currentSeq ? (seqArray.push(currentSeq)) : null;
    }
  }

  return seqArray;
}

export default function PrintPDFReport({ allJSONData }) {
  const classes = useStyles();

  const [allCPJSignatures, setAllCPJSignatures] = React.useState();
  const [allCPJRoutingsSummary, setAllCPJRoutingsSummary] = React.useState();
  const [allSequences, setAllSequences] = React.useState(allJSONData ? generateAllXREFSequenceArray(allJSONData.sequence) : []);   //This will store array of all sequence numbers
  const [allSeqERSInfo, setAllSeqERSInfo] = React.useState([]);
  const [allSeqWeldProcs, setAllSeqWeldProcs] = React.useState([]);
  const [openPDFDialog, setOpenPDFDialog] = React.useState(false)
  const [allThicknessSummaryData, setAllThicknessSummaryData] = React.useState()

  //On Component Mount load all the CPJ Signatures as well as all CPJ Routing Summary Records.
  const joint = new CPJJoint(allJSONData.xref);

  React.useEffect(() => {
    joint.getAllCPJSignatures(setAllCPJSignatures);
  }, []);

  React.useEffect(() => {
    joint.getAllCPJRoutingsSummary(setAllCPJRoutingsSummary);
  }, []);

  if (
    (allJSONData.nextJob ? allJSONData.nextJob.trim() : allJSONData.nextJob) === JFP2
  ) {
    return null; // If current CPJ routing is initial or final completed then don't allow user to see Sign FAB.  If
  }

  return (
    <div className={classes.spacing}>
      <Tooltip title="PDF Report" placement="left">
        <Fab
          className={classes.fab}
          onClick={() =>
            handleClickOpen(
              allJSONData.xref,
              allJSONData.sequence,
              allJSONData.processType,
              allJSONData.extraDetails,
              allCPJSignatures,
              allCPJRoutingsSummary,
              allSequences,
              allSeqERSInfo,
              setAllSeqERSInfo,
              allSeqWeldProcs,
              setAllSeqWeldProcs,
              setAllThicknessSummaryData,
              setOpenPDFDialog
            )
          }
        >
          <PrintIcon />
        </Fab>
      </Tooltip>

      {openPDFDialog ? (<ConfirmOpenPDF
        openPDFDialog={openPDFDialog}
        setOpenPDFDialog={setOpenPDFDialog}
        allJSONData={allJSONData}
        allCPJSignatures={allCPJSignatures}
        allCPJRoutingsSummary={allCPJRoutingsSummary}
        allSeqERSInfo={allSeqERSInfo}
        allSeqWeldProcs={allSeqWeldProcs}
        allThicknessSummaryData={allThicknessSummaryData}
      />) : null}

    </div>
  );
}
