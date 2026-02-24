import {DocumentProperties, HeaderInfo} from "../../../model";
import createHeaderTable from "../CreateHeaderTable";


export default function createCommentsPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                           currentSequence: string, comments: any) {
    //Comments Tabel
    documentProperties.doc.addPage("a4", "l");

    createHeaderTable(documentProperties, headerInfo, "COMMENTS FOR XREF: " + headerInfo.xref, documentProperties.lineHeight * 2);

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [["COMMENT", "SEQUENCE", "BADGE", "DATE", "DEPT", "NAME"]],
        body: comments
    });
}