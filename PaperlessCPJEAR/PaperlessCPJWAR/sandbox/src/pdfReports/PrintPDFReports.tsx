// import Fab from "@material-ui/core/Fab";
// import { makeStyles } from "@material-ui/core/styles";
// import Tooltip from "@material-ui/core/Tooltip";
// import PrintIcon from "@material-ui/icons/Print";
// import React from "react";
// import notify, { ERROR } from "../../components/alerts/notifier";
// import CPJJoint from "../customShared/CPJJoint";
// import ConfirmOpenPDF from "./ConfirmOpenPDF";
// import PMIServices from "../pmi/PMIServices";
// import { P1, P2, POLY, MOBILE_ERS_BASE, CREDS_LOCAL, CREDS_ERS, EBDT_BASE, LEADF1, LEADP1, LEADL3, LEADC4, LEADF4, LEADL6, LEADB4 } from '../../Constants';
// import axios from "axios";

// const useStyles = makeStyles(theme => ({
//   spacing: {
//     position: "fixed",
//     bottom: theme.spacing(20),
//     right: theme.spacing(2)
//   },
//   fab: {
//     color: "white",
//     backgroundColor: "#3498db",
//     "&:hover": {
//       backgroundColor: "#1f74ad"
//     }
//   }
// }));

// const getBayDataBySequence = (xref, sequence, processType, allSeqBayData, setAllSeqBayData) => {
//   //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
//   const updatedSequence =
//     sequence < 10
//       ? `0${sequence.toString()}`
//       : sequence.toString();
//   let url

//   if (processType === POLY) {
//     url = `${EBDT_BASE}/rest/shielding/poly/${xref}/requirements?seq=${updatedSequence}`;
//   }
//   else if (processType.includes("LEAD")) {
//     url = `${EBDT_BASE}/rest/shielding/lead/${xref}/requirements?seq=${updatedSequence}`;
//   }


//   axios
//     .get(url, CREDS_ERS)
//     .then(response => {
//       // console.log(`ERS Information for sequence ${updatedSequence}`);
//       console.log(response.data);

//       const resJSONString = JSON.stringify(response.data);

//       const packagedBayData = JSON.parse(
//         `{"xrefSequence": "${updatedSequence}", "bayData": ${resJSONString}}`
//       );

//       setAllSeqBayData(allSeqBayData => [
//         ...allSeqBayData,
//         packagedBayData
//       ]);
//     })
//     .catch(error => {
//       console.log(error);
//     });
// }

// //get all bay data https://ebdtw-dev.ebnet.gdeb.com/rest/shielding/poly/9BQAC/requirements?seq=01
// const getAllBayData = (xref, processType, allSequences, allSeqBayData, setAllSeqBayData) => {
//   const allSeqBayDataCalls = allSequences.map(sequence =>
//     getBayDataBySequence(
//       xref,
//       sequence,
//       processType,
//       allSeqBayData,
//       setAllSeqBayData
//     )
//   )

//   return Promise.all(allSeqBayDataCalls)
//     .then(() => {
//       return Promise.resolve("Success");
//     })
//     .catch(e => {
//       console.log(e);
//       return Promise.reject();
//     });
// }

// const getAllThicknessSummaryData = (xref, sequence, setAllThicknessSummaryData) => {
//   const url = `${MOBILE_ERS_BASE}/getAllThicknessSummarys/${xref}/${sequence}`;
//   axios
//     .get(url, CREDS_LOCAL)
//     .then(response => {
//       setAllThicknessSummaryData(response.data.data);
//     })
//     .catch(function (error) {
//       console.log(error);
//     });
// };

// const getAllStopLightStatus = (xref, sequence, setAllStopLightStatus) => {
//   const url = `${MOBILE_ERS_BASE}/getAllStopLightStatuses/${xref}`;
//   axios
//     .get(url, CREDS_LOCAL)
//     .then(response => {
//       console.log(response.data.data)
//       setAllStopLightStatus(response.data.data);
//     })
//     .catch(function (error) {
//       console.log(error);
//     });
// };

// //Async function to get Information as well as Weld Procedures for all xref sequences.  Puts the data into JSON ready arrays which the 
// //  PDF Report then can use.  There is currently no individual service to get All data for all sequences.  Drop 2 or in the future this should be
// //  revisited.  Potential LDAP issues if we spam the server with too many service calls at the same time.  e.g.  6 Sequences would require 6 separate ERS service calls to piece the data together!
// const getDataForReport = async (xref, sequence, processType, allSequences, allSeqERSInfo, setAllSeqERSInfo, allSeqWeldProcs, setAllSeqWeldProcs, setAllThicknessSummaryData, allSeqBayData, setAllSeqBayData, setAllStopLightStatus, setPMIViews) => {

//   setAllSeqERSInfo([]);
//   setAllSeqWeldProcs([]);
//   setAllThicknessSummaryData([])
//   setAllSeqBayData([])
//   setAllStopLightStatus([])

//   const pmiServ = new PMIServices(xref);  

//   pmiServ.getViews().then((response) => {response && setPMIViews(response);}).catch(error => {
//     console.log("Unable to get PMI Views for PDF Report. " + error)
//     setPMIViews([]) //Service returns 400 if failed so need to set to empty array
//   })

//   const joint = new CPJJoint(xref);

//   await joint.getAllERSInformation(allSequences, allSeqERSInfo, setAllSeqERSInfo)

//   switch (processType) {
//     case P1:
//     case P2:
//       await joint.getAllWeldProcedures(allSequences, allSeqWeldProcs, setAllSeqWeldProcs)

//       break
//     case POLY:
//       await getAllThicknessSummaryData(xref, sequence, setAllThicknessSummaryData)
//       await getAllBayData(xref, processType, allSequences, allSeqBayData, setAllSeqBayData)
//       await getAllStopLightStatus(xref, sequence, setAllStopLightStatus)
//       break
//     case (LEADF1):
//     case (LEADP1):
//     case (LEADL3):
//     case (LEADC4):
//     case (LEADF4):
//     case (LEADB4):
//     case (LEADL6):
//       await getAllBayData(xref, processType, allSequences, allSeqBayData, setAllSeqBayData)
//       break
//   }


//   return await "Success";
// };

// const handleClickOpen = (
//   xref,
//   sequence,
//   processType,
//   extraDetails,
//   allCPJRoutingsSummary,
//   allSequences,
//   allSeqERSInfo,
//   setAllSeqERSInfo,
//   allSeqWeldProcs,
//   setAllSeqWeldProcs,
//   setAllThicknessSummaryData,
//   setOpenPDFDialog,
//   allSeqBayData,
//   setAllSeqBayData,
//   setAllStopLightStatus,
//   setPMIViews,
// ) => {


//   getDataForReport(xref, sequence, processType, allSequences, allSeqERSInfo, setAllSeqERSInfo, allSeqWeldProcs, setAllSeqWeldProcs, setAllThicknessSummaryData, allSeqBayData, setAllSeqBayData, setAllStopLightStatus, setPMIViews).then((response) => {

//     if (response === "Success") {

//       if (!allCPJRoutingsSummary) {
//         notify("The CPJ Routings Summary Data is not ready.", ERROR);
//       }
//       else if (!extraDetails) {
//         notify("Error with Extra Details", ERROR)
//       }
//       else {
//         setOpenPDFDialog(true);
//       }
//     }
//     else {
//       notify("There was a problem getting inforomation and weld procedure data. Try again later.", ERROR)
//     }
//   }
//   )

// };

// //ERS get all info function will need a list of all sequences for this xref.  Generate and set array of sequences.
// const generateAllXREFSequenceArray = (defaultSequence) => {

//   const seqArray = [];

//   let currentSeq = parseInt(defaultSequence);

//   if (currentSeq > 0) {
//     currentSeq ? (seqArray.push(currentSeq)) : null;  //Add default seq to array first.
//     while (--currentSeq) {  //Decrement and add sequences until none left
//       currentSeq ? (seqArray.push(currentSeq)) : null;
//     }
//   }

//   return seqArray;
// }

export const PrintPDFReports = () =>{
  
}
// export default function PrintPDFReport({ allJSONData }) {
//   const classes = useStyles();

//   const [allCPJRoutingsSummary, setAllCPJRoutingsSummary] = React.useState();
//   const [allSequences, setAllSequences] = React.useState(allJSONData ? generateAllXREFSequenceArray(allJSONData.sequence) : []);   //This will store array of all sequence numbers
//   const [allSeqERSInfo, setAllSeqERSInfo] = React.useState([]);
//   const [allSeqWeldProcs, setAllSeqWeldProcs] = React.useState([]);
//   const [openPDFDialog, setOpenPDFDialog] = React.useState(false)
//   const [allThicknessSummaryData, setAllThicknessSummaryData] = React.useState()
//   const [allSeqBayData, setAllSeqBayData] = React.useState([]);
//   const [allStopLightStatus, setAllStopLightStatus] = React.useState([]);
//   const [pmiViews, setPMIViews] = React.useState();
  

//   //On Component Mount load all the CPJ Signatures as well as all CPJ Routing Summary Records.
//   const joint = new CPJJoint(allJSONData.xref);


//   React.useEffect(() => {
//     joint.getAllCPJRoutingsSummary(setAllCPJRoutingsSummary);
//   }, []);

//   // React.useEffect(() => {
//   //   const pmiServ = new PMIServices(allJSONData.xref);  //TODO hardcode to get data
//   //   // const pmiServ = new PMIServices("9ZU43");
//   //   pmiServ.getViews().then((response) => {response && setPMIViews(response);}).catch(error => {
//   //     console.log("Unable to get PMI Views for PDF Report. " + error)
//   //     setPMIViews([]) //Service returns 400 if failed so need to set to empty array
//   //   })
//   // }, []);


//   // CGOLDM-2006 Update and cleaned up to work with P1 JFP1 as well.  function is in nextJobChecks component and called in Dashboard
//   // if (
//   //   (allJSONData.nextJob ? allJSONData.nextJob.trim() : allJSONData.nextJob) === JFP2
//   //   ) {
//   //   return null; // If current CPJ routing is initial or final completed then don't allow user to see Sign FAB.  If
//   // }

//   return (
//     <div className={classes.spacing}>
//       <Tooltip title="PDF Report" placement="left">
//         <Fab
//           className={classes.fab}
//           onClick={() =>
//             handleClickOpen(
//               allJSONData.xref,
//               allJSONData.sequence,
//               allJSONData.processType,
//               allJSONData.extraDetails,
//               allCPJRoutingsSummary,
//               allSequences,
//               allSeqERSInfo,
//               setAllSeqERSInfo,
//               allSeqWeldProcs,
//               setAllSeqWeldProcs,
//               setAllThicknessSummaryData,
//               setOpenPDFDialog,
//               allSeqBayData,
//               setAllSeqBayData,
//               setAllStopLightStatus,
//               setPMIViews,
//             )
//           }
//         >
//           <PrintIcon />
//         </Fab>
//       </Tooltip>

//       {openPDFDialog ? (<ConfirmOpenPDF
//         openPDFDialog={openPDFDialog}
//         setOpenPDFDialog={setOpenPDFDialog}
//         allJSONData={allJSONData}
//         allCPJRoutingsSummary={allCPJRoutingsSummary}
//         allSeqERSInfo={allSeqERSInfo}
//         allSeqWeldProcs={allSeqWeldProcs}
//         allThicknessSummaryData={allThicknessSummaryData}
//         allSeqBayData={allSeqBayData}
//         allStopLightStatus={allStopLightStatus}
//         allAttachments={ allJSONData.attachments}
//         pmiViews={pmiViews}
//       />) : null}

//     </div>
//   );
// }
