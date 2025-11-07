import ParsePMIViews from "../ParseData/ParsePMIViews";
import {DocumentProperties, HeaderInfo, ViewKey} from "../../../model";

export default function CreatePMIViewsPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                           currentSequence: string, pmiViews: ViewKey[]) {

    const pmiViewsDisplay = ParsePMIViews(pmiViews);

    documentProperties.doc.addPage("a4", "l");
    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "PMI Views for XREF: " + headerInfo.xref,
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

    //Weld Procedures Tabel
    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [
            [
                "",  //Column used for record counting
                "VIEW NAME",
                "OWNING MODEL",
                "OWNING MODEL REV.",
            ]
        ],
        body: pmiViewsDisplay
    });
}