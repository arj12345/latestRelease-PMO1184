import createHeaderTable from "../CreateHeaderTable";

export default function createAttachmentsPage(documentProperties: any, headerInfo: any, attachments: any) {
    documentProperties.doc.addPage("a4",  "l");

    createHeaderTable(documentProperties, headerInfo, "ATTACHMENTS: " + headerInfo.xref, documentProperties.lineHeight * 2);

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },
        // columnStyles: {
        //     0: { cellWidth: 51 }
        // },
        
        head: [["ATTACHMENT", "SEQUENCE", "BADGE", "FILE TYPE", "TIME ADDED", "STATUS", "MODIFIED TIME", "MODIFIED BADGE"]],
        body: attachments
    });
}