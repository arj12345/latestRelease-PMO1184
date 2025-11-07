import {DocumentProperties, HeaderInfo} from "../../../model";


export default function createCommentsPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                           currentSequence: string, comments: any) {
    //Comments Tabel
    documentProperties.doc.addPage("a4", "p");

    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "COMMENTS FOR XREF: " + headerInfo.xref,
            colSpan: 4
        }]],
        body: [
            [
                "HULL: " + headerInfo.hull,
                "DRAWING: " + headerInfo.drawing,
                "REV: " + headerInfo.rev,
                "JOINT: " + headerInfo.jointNum
            ],
        ]
    });

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [["COMMENT", "SEQUENCE", "BADGE", "DATE", "DEPT", "NAME"]],
        body: comments
    });
}