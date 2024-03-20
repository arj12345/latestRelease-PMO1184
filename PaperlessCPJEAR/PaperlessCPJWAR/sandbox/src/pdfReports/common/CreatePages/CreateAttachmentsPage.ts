export default function createAttachmentsPage(documentProperties: any, headerInfo: any, attachments: any) {
    documentProperties.doc.addPage("a4",  "l");
    //Routing Signatures for given XREF
    //get what page this is

    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },

        head: [[{
            content: "ATTACHMENTS: " + headerInfo.xref,
            colSpan: 4
        }]],
        body: [
            [
                "HULL: " + headerInfo.hull,
                "DRAWING: " + headerInfo.drawing,
                "REV: " + headerInfo.rev,
                "JOINT: " + headerInfo.jointNum
            ]
        ]
    });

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