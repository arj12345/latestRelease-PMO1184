 /*
 Contains function for appending the pages of all passed in
 attachment PDF files to the passed in main output PDF file.

 Author: Tim Wicks
 */

 import { PDFDocument } from "pdf-lib";
 import {jsPDFDocument} from "jspdf-autotable";
 import {AttachmentMetaData} from "../../model/internal/Miscellaneous";
 import axios from "axios";
 import {GET_ATTACHMENT_BLOB} from "../../constants/Urls";

 export default async function appendAttachmentPDFS(mainJspdf: jsPDFDocument, attachments: AttachmentMetaData[],
                                                    xref: string){
     //Initialize array of PDF file data with data from main output PDF
     let attachmentPDFDataArrays = [mainJspdf.output("arraybuffer")];


     //Get the attachment IDs of all PDF attachments
     const attachmentIdsArray = attachments.reduce(
         (attachmentIds: number[], attachment: AttachmentMetaData) => {
             if(attachment.attachmentType?.toUpperCase() === "PDF"){
                 attachmentIds.push(attachment.id.attachmentId);
             }
      
             return attachmentIds;
         },
         []
     );

     if(attachmentIdsArray.length > 0){
         //Retrieve file data for each attachment PDF (encoded with btoa) from web service,
         //decode it, and add it to the file data array
         attachmentIdsArray.forEach((attachmentId: number) => {
             (async () => {
                 const payload = {
                     xrefId: xref,
                     attachmentId: attachmentId
                 };

                 await axios.post(GET_ATTACHMENT_BLOB, payload).then((response: any) => {
                     const responseData = response.data.data;
                     const binaryString = Array.from(new Uint8Array(responseData.blobAndInfoList[0].attachment), byte =>
                         String.fromCharCode(byte)).join("");
                     attachmentPDFDataArrays.push(binaryString);
                 });
             })();
         });
     }

     //Create output PDF document
     const outputPdf = await PDFDocument.create();

     //For each PDF file in the file data array, load it as a PDFDocument and copy the pages
     const pagesToAppend = attachmentPDFDataArrays.map(async arrayData => {
         const attachmentPDF = await PDFDocument.load(arrayData);
         return outputPdf.copyPages(attachmentPDF, attachmentPDF.getPageIndices());
     });

     //Add all copied pages to the output document
     await Promise.all(pagesToAppend).then(allPages => {
         allPages.forEach(pageArray => {
             pageArray.forEach((page: any) => {
                 outputPdf.addPage(page);
             });
         });
     });

     //Return the output document as a Blob
     return new Blob([await outputPdf.save()], {type: 'application/pdf'});
 }