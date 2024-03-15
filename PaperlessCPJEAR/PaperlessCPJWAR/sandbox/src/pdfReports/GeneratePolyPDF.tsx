// import TextField from "@material-ui/core/TextField";
// import Container from "@material-ui/core/Container";
// import React, { useState } from "react";
// import CustomButton from "../customShared/CustomButton";
// import axios from "axios";
// import notify, { ERROR } from "../alerts/notifier";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import { domainToASCII } from "url";
// import { P2_WELDINT_OR_FINAL } from "../../Constants"
// import { convertUTCDateToLocalDate } from "../helpers/cpjUtils"
// import parseAllComments from "./common/ParseData/ParseComments"
// import parseRoutingsSummary from "./common/ParseData/ParseRoutingsSummary"
// import parseSignatures from "./common/ParseData/ParseSignatures"
// import parseWeldProcedures from "./common/ParseData/ParseWeldProcedures"
// import createCommentsPage from "./common/CreatePages/CreateCommentsPage"
// import createP2InfoPage from "./common/CreatePages/CreateP2InfoPage"
// import createRoutingsSummaryPage from "./common/CreatePages/CreateRoutingsSummaryPage"
// import createRoutingsSignaturesPage from "./common/CreatePages/CreateRoutingsSignaturesPage"
// import createWeldProceduresPage from "./common/CreatePages/CreateWeldProceduresPage"
// import addDateAndPageHeader from "./common/AddDateAndPageHeader"
// import createPolyInfoPage from "./common/CreatePages/CreatePolyInfoPage"
// import parseThicknessSummary from "./common/ParseData/ParseTicknessSummary";
// import createThicknessSummaryPage from "./common/CreatePages/CreateThicknessSummaryPage";
// import parseOqeDefinitions from "./common/ParseData/ParseOqeDefinitions"
// import createOQEsDefinitionPage from './common/CreatePages/CreateOQEsDefinitionPage'
// import parseAttachments from "./common/ParseData/parseAttachments"
// import createAttachmentsPage from './common/CreatePages/CreateAttachmentsPage'
// import CreatePMIViewsPage from "./common/CreatePages/CreatePMIViewsPage"
// import appendAttachmentPDFS from './common/AppendAttachmentPDFs'


export const GeneratePolyPDF = () => {
    
}


// function GeneratePolyPDF(
//     userInfo,
//     ersInfo,
//     ersWeldProcedures,
//     ersComments,
//     cpjSignatures,
//     cpjGatherAllData,
//     drawing,
//     hull,
//     jointNum,
//     rev,
//     sequence,
//     xref,
//     nextJob,
//     extraDetails,
//     allCPJSignatures,
//     allCPJRoutingsSummary,
//     allSeqERSInfo,
//     allThicknessSummaryData,
//     allSeqBayData,
//     allStopLightStatus,
//     oqeProcessTypeData,
//     allAttachments,
//     pmiViews,
// ) {
//     const today = new Date();
//     const rawCPJComments = cpjGatherAllData.comments

//     //document constants
//     let doc = new jsPDF('portrait');

//     const leftMargin = 5;
//     const lineHeight = 10;
//     const docWidth = doc.internal.pageSize.getWidth();
//     const docHeight = doc.internal.pageSize.getHeight();
//     const tab = "    ";
//     const documentProperties = {
//         doc: doc,
//         leftMargin: leftMargin,
//         lineHeight: lineHeight,
//         docWidth: docWidth,
//         docHeight: docHeight,
//         tab: tab
//     }
//     doc.deletePage(1)

//     const headerInfo = {
//         xref: xref,
//         hull: hull,
//         drawing: drawing,
//         rev: rev,
//         jointNum: jointNum
//     }

//     const allSequences = []

//     function sortFunction(a, b) {
//         if (a === b) {
//             return 0
//         }
//         else {
//             return (a > b ? -1 : 1)
//         }
//     }

//     for (let i = 0; i < allSeqERSInfo.length; i++) {
//         const currentSequence = allSeqERSInfo[i].xrefSequence
//         allSequences.push(currentSequence/*parseInt(currentSequence, 10)*/)
//     }

//     allSequences.sort(sortFunction)

//     for (let j = 0; j < allSequences.length; j++) {
//         const currentSequence = allSequences[j]
//         //createP2InfoPage(documentProperties, headerInfo, allSeqERSInfo[j].info, currentSequence)
//         let bayDesignReqs
//         let stopLightStatus
//         if (allSeqBayData) {
//             for (let k = 0; k < allSeqBayData.length; k++) {
//                 if (allSeqBayData[k].xrefSequence === currentSequence) {
//                     bayDesignReqs = allSeqBayData[k].bayData.polyInstallReq
//                     break
//                 }
//             }
//         }
//         if (allStopLightStatus) {
//             for (let k = 0; k < allStopLightStatus.length; k++) {
//                 if (allStopLightStatus[k].Sequence === currentSequence) {
//                     stopLightStatus = allStopLightStatus[k].GreenYellowRedStatus
//                     break
//                 }
//             }
//         }
//         createPolyInfoPage(documentProperties, headerInfo, allSeqERSInfo[j].info, bayDesignReqs, stopLightStatus, currentSequence)

//         CreatePMIViewsPage(documentProperties, headerInfo, currentSequence, pmiViews)
//         //parse and create thickness summary
//         const thicknessSummary = parseThicknessSummary(allThicknessSummaryData, currentSequence)
//         createThicknessSummaryPage(documentProperties, headerInfo, currentSequence, thicknessSummary)
//         const routingSummary = parseRoutingsSummary(allCPJRoutingsSummary, currentSequence)
//         createRoutingsSummaryPage(documentProperties, headerInfo, currentSequence, routingSummary)

//         const signatures = parseSignatures(allCPJSignatures, currentSequence)
//         createRoutingsSignaturesPage(documentProperties, headerInfo, currentSequence, signatures)
//     }
//     const attachments = parseAttachments(allAttachments)
//     createAttachmentsPage(documentProperties, headerInfo, attachments)
//     const comments = parseAllComments(ersComments, rawCPJComments)
//     createCommentsPage(documentProperties, headerInfo, 0, comments)
//     const oqeDefinitionsData = parseOqeDefinitions(oqeProcessTypeData)
//     createOQEsDefinitionPage(documentProperties, headerInfo, oqeDefinitionsData)
//     addDateAndPageHeader(documentProperties, today, userInfo)

//     //NOTE: Disabling the below code that appends the contents of attachments to the output PDF.
//     //This is because of heap overflow errors when retrieving attachments with web service. This
//     //appears to be related to trying to use JSON to pass large files by stringifying their contents.
//     //This can probably be fixed this by using a better transfer protocol for the attachment files,
//     //but for now we're going to disable the feature.

//     // appendAttachmentPDFS(doc, allAttachments, xref).then(
//     //     pdfBlob => {
//     //         console.log("PDF generated successfully")
//     //         window.open(URL.createObjectURL(pdfBlob));  // will open a new tab
//     //     },
//     //     reason => {
//     //         console.log("PDF generation failed")
//     //     }
//     // );

//     console.log("Opening output PDF in new window");
//     doc.output("dataurlnewwindow", { filename: xref + "_report.pdf" });
// };

// export default GeneratePolyPDF