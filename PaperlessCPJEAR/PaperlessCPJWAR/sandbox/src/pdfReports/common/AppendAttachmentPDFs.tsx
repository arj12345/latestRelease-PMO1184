// /*
// Contains function for appending the pages of all passed in
// attachment PDF files to the passed in main output PDF file.

// Author: Tim Wicks
// */

// import { PDFDocument, PDFPage } from "pdf-lib";
// import jsPDF from "jspdf";
// import AttachmentServices from "../../attachments/AttachmentServices";

export default async function AppendAttachmentPDFs(){
    
}

// export default async function AppendAttachmentPDFs(mainJspdf, attachments, xref){
//     //Initialize array of PDF file data with data from main output PDF
//     let attachmentPDFDataArrays = [mainJspdf.output("arraybuffer")];

//     //Get the attachment IDs of all PDF attachments
//     const attachmentIdsArray = attachments.reduce(
//         (attachmentIds, attachment) => {
//             if(attachment.attachmentType.toUpperCase() === "PDF"){
//                 attachmentIds.push(attachment.id.attachmentId);
//             }
      
//             return attachmentIds;
//         },
//         []
//     );

//     if(attachmentIdsArray.length > 0){
//         //Retrieve file data for each attachment PDF (encoded with btoa) from web service,
//         //decode it, and add it to the file data array
//         const attachmentServiceHandler = new AttachmentServices(xref, null, null, null, null);

//         await attachmentServiceHandler.getAttachmentBlob(attachmentIdsArray).then(response => {
//             response.data.data.blobAndInfoList.forEach(blobData => {
//                 let decodedAttachmentData = atob(Buffer.from(blobData.attachment).toString('base64'));
//                 attachmentPDFDataArrays.push(decodedAttachmentData);
//             });
//         });
//     }

//     //Create output PDF document
//     const outputPdf = await PDFDocument.create();

//     //For each PDF file in the file data array, load it as a PDFDocument and copy the pages
//     const pagesToAppend = attachmentPDFDataArrays.map(async arrayData => {
//         const attachmentPDF = await PDFDocument.load(arrayData);
//         return outputPdf.copyPages(attachmentPDF, attachmentPDF.getPageIndices());
//     });

//     //Add all copied pages to the output document
//     await Promise.all(pagesToAppend).then(allPages => {
//         allPages.forEach(pageArray => {
//             pageArray.forEach(page => {
//                 outputPdf.addPage(page);
//             });
//         });
//     });

//     //Return the output document as a Blob
//     return new Blob([await outputPdf.save()], {type: 'application/pdf'});
// }