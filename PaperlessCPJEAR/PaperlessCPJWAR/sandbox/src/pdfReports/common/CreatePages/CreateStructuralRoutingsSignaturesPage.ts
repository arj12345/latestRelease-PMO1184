import {DocumentProperties, HeaderInfo} from "../../../model";
import createHeaderTable from "../CreateHeaderTable";

export default function createStructuralRoutingsSignaturesPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                                     currentSequence: string, signatures: any) {
    documentProperties.doc.addPage("a4", "l");
    //Routing Signatures for given XREF
    //get what page this is

    createHeaderTable(documentProperties, headerInfo, "ROUTING SIGNATURES FOR XREF: " + headerInfo.xref, documentProperties.lineHeight * 2);

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 7, textColor: "000000" },
        columnStyles: {
            0: { cellWidth: 6 }
        },

        head: [["", "ROUTING", "STATUS", "ADDITIONAL INFO", "BADGE", "ES NAME", "DATE SIGNED",""]],
        body: signatures
    });
}