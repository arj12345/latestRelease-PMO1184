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
            colSpan: 7
        }]],
        body: [
            [
                "Hull: " + headerInfo.hull,
                "XREF: " + headerInfo.xref,
                "Joint No: " + headerInfo.jointNum,
                "Drawing No.: " + headerInfo.drawing,
                "DWG Drawing Rev.: " + headerInfo.rev,
                "ER/Lia.: " + headerInfo.er1,
                "Sequence: " + headerInfo.sequence
            ],
            [
                "Part1: " + headerInfo.part1,
                "Part2: " + headerInfo.part2,
                {content: "Root NDT - 5XVT: " + headerInfo.fiveXroot + "  VT: " + headerInfo.vtroot + "  PT: " + headerInfo.ptroot + "  MT: " + headerInfo.mtroot, colSpan: 2},
                {content: "Intermediate NDT - 5XVT: " + headerInfo.fiveXroot + "  VT: " + headerInfo.vtroot + "  PT: " + headerInfo.ptroot + "  MT: " + headerInfo.mtroot, colSpan: 1},
                {content: "Final NDT - 5XVT: " + headerInfo.fiveXfinal + "  VT: " + headerInfo.vtfinal + "  PT: " + headerInfo.ptfinal + "  MT: " + headerInfo.mtfinal, colSpan: 2},
            ]
        ]
    });
}