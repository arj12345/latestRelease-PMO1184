import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Fab from "@material-ui/core/Fab";
import PrintIcon from "@material-ui/icons/Print";
import GeneratePDF from "./GeneratePDF";
import Tooltip from "@material-ui/core/Tooltip";
import notify, { ERROR } from "../../components/alerts/notifier";
import CPJJoint from "../customShared/CPJJoint";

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

const handleClickOpen = (
  userInfo,
  ersInfo,
  ersWeldProcedures,
  ersComments,
  cpjSignatures,
  cpjGatherAllData,
  drawing,
  hull,
  jointNum,
  rev,
  sequence,
  xref,
  nextJob,
  extraDetails,
  allCPJSignatures,
  allCPJRoutingsSummary,
  allSeqERSInfo,
  allSeqWeldProcs
) => {

  // console.log("Logged in user data.  Could be useful for report?");
  // console.log(userInfo);

  // console.log("ERS Info, Weld Procedures and ERS Comments only below.");
  // console.log(ersInfo);
  // console.log(ersWeldProcedures);
  // console.log(ersComments);

  // console.log("ERS Extra Details");
  // console.log(extraDetails);

  // console.log("Next Job");
  // console.log(nextJob);


  // console.log("*** All CPJ Signatures including all OQEs and Filler OQES");
  // console.log(cpjSignatures);

  // console.log(
  //   "*** The Rest of CPJ important stuff like routing summary and CPJ Comments.  Don't use signatures data here since there are no attached OQE values!"
  // );
  // console.log(cpjGatherAllData);


  // console.log("Generate and open up Report Call");
  if (!allCPJSignatures || !allCPJRoutingsSummary) {
    notify("The CPJ Signatures and CPJ Routings Summary Data is not ready.", ERROR);
  }
  else if (!extraDetails) {
    notify("Error with Extra Details", ERROR)
  }
  else {
    //  debugger
    //  console.log("****** ALL CPJ Signatures  ******")
    //  console.log(allCPJSignatures)
    //  console.log("****** ALL CPJ Routings Summary  ******")
    //  console.log(allCPJRoutingsSummary)

    GeneratePDF(
      userInfo,
      ersInfo,
      ersWeldProcedures,
      ersComments,
      cpjSignatures,
      cpjGatherAllData,
      drawing,
      hull,
      jointNum,
      rev,
      sequence,
      xref,
      nextJob,
      extraDetails,
      allCPJSignatures,
      allCPJRoutingsSummary,
      allSeqERSInfo,
      allSeqWeldProcs
    );
    // <CPJ_ReportPDF/>
  }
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


  const joint = new CPJJoint(allJSONData.xref);

  React.useEffect(() => {
    joint.getAllCPJSignatures(setAllCPJSignatures);
  }, []);

  React.useEffect(() => {
    joint.getAllCPJRoutingsSummary(setAllCPJRoutingsSummary);
  }, []);

  React.useEffect(() => {
    debugger
    joint.getAllERSInformation(allSequences, allSeqERSInfo, setAllSeqERSInfo).then(() => console.log("All XREF Sequence Information Promises Resolved!" + allSeqERSInfo)
    )
      .catch(e => {
        console.log(e);
      });
  }, []);

  React.useEffect(() => {
    joint.getAllWeldProcedures(allSequences, allSeqWeldProcs, setAllSeqWeldProcs).then(() => console.log("All XREF Sequence Weld Procedures Promises Resolved!" + allSeqWeldProcs)
    )
      .catch(e => {
        console.log(e);
      });
  }, []);


  // xref={propsData.xref}
  // xrefSequence={propsData.sequence}
  // userInfo={propsData.userInfo}
  // currentRoutingCPJ={propsData.currentRoutingCPJ}
  // info={propsData.Info}
  // comments={propsData.comments}
  // weldProcedures={propsData.weldProcedures}
  // ebGatherAllData={propsData.ebGatherAllData}
  // cpjSignatures={propsData.cpjSignatures}


  return (
    <div className={classes.spacing}>
      <Tooltip title="PDF Report" placement="left">
        <Fab
          className={classes.fab}
          onClick={() =>
            handleClickOpen(
              allJSONData.userInfo,
              allJSONData.Info,
              allJSONData.weldProcedures,
              allJSONData.comments,
              allJSONData.cpjSignatures,
              allJSONData.ebGatherAllData,
              allJSONData.drawing,
              allJSONData.hull,
              allJSONData.jointNum,
              allJSONData.rev,
              allJSONData.sequence,
              allJSONData.xref,
              allJSONData.nextJob,
              allJSONData.extraDetails,
              allCPJSignatures,
              allCPJRoutingsSummary,
              allSeqERSInfo,
              allSeqWeldProcs
            )
          }
        >
          <PrintIcon />
        </Fab>
      </Tooltip>
    </div>
  );
}
