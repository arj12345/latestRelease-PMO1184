// import React, { useState } from "react";
// import axios from "axios";
// // import { jsPDF } from "jspdf";
// import autoTable from "jspdf-autotable";
// import { domainToASCII } from "url";
// import parseAllComments from "./common/ParseData/ParseComments"
// import parseRoutingsSummary from "./common/ParseData/ParseRoutingsSummary"
// import parseSignatures from "./common/ParseData/ParseSignatures"
// import parseWeldProcedures from "./common/ParseData/ParseWeldProcedures"
// import createCommentsPage from "./common/CreatePages/CreateCommentsPage"
// import createP2InfoPage from "./common/CreatePages/CreateP2InfoPage"
// import createRoutingsSummaryPage from "./common/CreatePages/CreateRoutingsSummaryPage"
// import createRoutingsSignaturesPage from "./common/CreatePages/CreateRoutingsSignaturesPage"
// import createWeldProceduresPage from "./common/CreatePages/CreateWeldProceduresPage"
// import CreatePMIViewsPage from "./common/CreatePages/CreatePMIViewsPage"
// import addDateAndPageHeader from "./common/AddDateAndPageHeader"
// import parseOqeDefinitions from "./common/ParseData/ParseOqeDefinitions"
// import createOQEsDefinitionPage from './common/CreatePages/CreateOQEsDefinitionPage'
// import createAttachmentsPage from './common/CreatePages/CreateAttachmentsPage'

export const GenerateP2PDF = () => {
    
}

// function GenerateP2PDF({userInfo, ersInfo, ersWeldProcedures, ersComments, cpjSignatures, cpjGatherAllData, drawing, hull, jointNum, rev, sequence, xref, nextJob, extraDetails, allCPJSignatures, allCPJRoutingsSummary, allSeqERSInfo, allSeqWeldProcs, oqeProcessTypeData, allAttachments, pmiViews} : any) {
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

//     function sortFunction(a: number, b: number) {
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
//         //TODO: fix errors below
//         // createP2InfoPage(documentProperties, headerInfo, allSeqERSInfo[j].info, currentSequence)
//         // const weldProcedures = parseWeldProcedures(allSeqWeldProcs, currentSequence)
//         // CreatePMIViewsPage(documentProperties, headerInfo, currentSequence, pmiViews)
//         // createWeldProceduresPage(documentProperties, headerInfo, currentSequence, weldProcedures)
//         // const routingSummary = parseRoutingsSummary(allCPJRoutingsSummary, currentSequence)
//         // createRoutingsSummaryPage(documentProperties, headerInfo, currentSequence, routingSummary)
//         // const signatures = parseSignatures(allCPJSignatures, currentSequence)
//         // createRoutingsSignaturesPage(documentProperties, headerInfo, currentSequence, signatures)
//     }

//             //TODO: fix errors below

//     // const attachments = parseAttachments(allAttachments)
//     // createAttachmentsPage(documentProperties, headerInfo, attachments)
//     // const comments = parseAllComments(ersComments, rawCPJComments)
//     // createCommentsPage(documentProperties, headerInfo, 0, comments)
//     // const oqeDefinitionsData = parseOqeDefinitions(oqeProcessTypeData)
//     // createOQEsDefinitionPage(documentProperties, headerInfo, oqeDefinitionsData)
//     // addDateAndPageHeader(documentProperties, today, userInfo)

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

// export default GenerateP2PDF