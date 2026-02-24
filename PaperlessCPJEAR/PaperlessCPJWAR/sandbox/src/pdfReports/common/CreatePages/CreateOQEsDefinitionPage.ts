import {DocumentProperties, HeaderInfo} from "../../../model";

export default function createOQEsDefinitionPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                                 oqeDefinitionsData: any) {
    documentProperties.doc.addPage("a4", "l");
    //Routing Signatures for given XREF
    //get what page this is

    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },

        head: [[{
            content: "OQE GLOSSARY: " + headerInfo.xref,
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
        columnStyles: {
            0: { cellWidth: 51 } // this cell width is wide enough to not wrap the longest oqe name we have SHEATHING_PLATE_WELDING_ORIENTATION as of 5/12/22
        },

        head: [["OQE", "DEFINITION"]],
        body: oqeDefinitionsData
    });
}