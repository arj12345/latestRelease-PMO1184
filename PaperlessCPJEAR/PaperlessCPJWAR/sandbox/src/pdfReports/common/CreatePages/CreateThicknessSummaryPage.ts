import {DocumentProperties, HeaderInfo} from "../../../model";

export default function createThicknessSummaryPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                                   currentSequence: string, thicknessSummary: any) {
    documentProperties.doc.addPage("a4", "l");
    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "Thickness Summary FOR XREF: " + headerInfo.xref,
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

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [[

            "LAYER",
            "WASHER",
            "T1",
            "T2",
            "T3",
            "KIND",
            "TYPE"

        ]],
        body: thicknessSummary
    });
}