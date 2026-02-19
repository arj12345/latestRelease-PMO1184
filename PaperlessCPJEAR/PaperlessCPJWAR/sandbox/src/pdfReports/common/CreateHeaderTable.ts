import {DocumentProperties, HeaderInfo} from "../../model";

export default function createHeaderTable(
    documentProperties: DocumentProperties,
    headerInfo: HeaderInfo,
    title: string,
    startY: number
) {
    documentProperties.doc.autoTable({
        startY: startY,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 14, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 8, textColor: "000000" },
        head: [[{
            content: title,
            colSpan: 10
        }]],
        body: [
            [
                "HULL: " + headerInfo.hull,
                "XREF: " + headerInfo.xref,
                "JOINT NO: " + headerInfo.jointNum,
                "DWG NO: " + headerInfo.drawing,
                "DWG REV: " + headerInfo.rev,
                "ER1/LIA1: " + headerInfo.er1,
                "ER2/LIA2: " + headerInfo.er2,
                "ER3/LIA3: " + headerInfo.er3,
                "ER4/LIA4: " + headerInfo.er4,
                "SEQ: " + headerInfo.sequence
            ],
            [
                "DYPN1: " + headerInfo.part1,
                "DYPN2: " + headerInfo.part2,
                {content: "ROOT NDT - 5XVT: " + headerInfo.fiveXroot + "  VT: " + headerInfo.vtroot + "  PT: " + headerInfo.ptroot + "  MT: " + headerInfo.mtroot, colSpan: 3},
                {content: "INTERMEDIATE NDT - 5XVT: " + headerInfo.fiveXroot + "  VT: " + headerInfo.vtroot + "  PT: " + headerInfo.ptroot + "  MT: " + headerInfo.mtroot, colSpan: 2},
                {content: "FINAL NDT - 5XVT: " + headerInfo.fiveXfinal + "  VT: " + headerInfo.vtfinal + "  PT: " + headerInfo.ptfinal + "  MT: " + headerInfo.mtfinal, colSpan: 3},
            ]
        ]
    });
}