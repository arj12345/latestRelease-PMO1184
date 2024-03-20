import {DocumentProperties, HeaderInfo} from "../../../model";

export default function createWeldProceduresPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                                 currentSequence: string, weldProcs: any) {
    documentProperties.doc.addPage("a4", "p");
    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "WELD PROCEDURES FOR XREF: " + headerInfo.xref,
            colSpan: 4
        }]],
        body: [
            [
                "SEQ: " + currentSequence,
                "HULL: " + headerInfo.hull,
                "DRAWING: " + headerInfo.drawing,
                "REV: " + headerInfo.rev,
            ],
            [
                "JOINT: " + headerInfo.jointNum
            ]
        ]
    });

    //Weld Procedures Tabel
    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [
            [
                "",
                "",
                "",
                "",
                "",
                { content: "POSITION", colSpan: 6, styles: { halign: 'center' } }
            ],
            [
                "ACT",
                "TECHNIQUE SHEET",
                "REV",
                "ELECTRODE",
                "PROCEDURE",
                "1",
                "2",
                "3",
                "4",
                "5",
                "6"
            ]
        ],
        body: weldProcs
    });
}