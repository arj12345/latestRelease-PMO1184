import {DocumentProperties, HeaderInfo} from "../../../model";

export default function createRoutingsSignaturesPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                                     currentSequence: string, signatures: any) {
    documentProperties.doc.addPage("a4", "l");
    //Routing Signatures for given XREF
    //get what page this is

    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },

        head: [[{
            content: "ROUTING SIGNATURES FOR XREF: " + headerInfo.xref,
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
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },
        columnStyles: {
            0: { cellWidth: 6 }
        },

        head: [["", "ROUTING", "ST", "STATUS", "COMMENTS", "ES NAME", "BADGE", "DATE SIGNED", "MODIFIED",""]],
        body: signatures
    });
}