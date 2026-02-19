import {DocumentProperties, HeaderInfo} from "../../../model";

export default function createStructuralRoutingsPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                                  currentSequence: string, routings: any) {
    documentProperties.doc.addPage("a4", "l");
    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 14, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 13, textColor: "000000" },
        head: [[{
            content: "ROUTING SUMMARY FOR 1XREF: " + headerInfo.xref,
            colSpan: 5
        }]],
        body: [
            [
                "SEQ: " + currentSequence,
                "HULL: " + headerInfo.hull,
                "DRAWING: " + headerInfo.drawing,
                "REV: " + headerInfo.rev,
                "JOINT: " + headerInfo.jointNum
            ]
        ]
    });

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 12, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 10, textColor: "000000" },

        head: [["ROUTING", "STATUS"]],
        body: routings
    });
}