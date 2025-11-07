import { DocumentProperties, HeaderInfo, SequenceErsInfo } from "../../../model";


export default function createStructuralInfoPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
    allSeqERSInfo: SequenceErsInfo[], currentSequence: string) {

    const matchingERSInfoSeq = allSeqERSInfo.filter(seqERSInfo => seqERSInfo.xrefSequence === currentSequence)
    const sequenceInfo = matchingERSInfoSeq[0].info

    if (!sequenceInfo) {
        return
    }

    //const pageInfo = documentProperties.doc.internal.getCurrentPageInfo();
    //const pageNumber = pageInfo.pageNumber;

    //if (pageNumber !== 1) {
    documentProperties.doc.addPage("a4", "l");
    const docWidth = documentProperties.doc.internal.pageSize.getWidth();

    //}
    //EB Message
    documentProperties.doc.setFontSize(18);
    documentProperties.doc.setFont("Helvetica");
    documentProperties.doc.text(
        "GENERAL DYNAMICS ELECTRIC BOAT CORPORATION",
        docWidth / 2,
        documentProperties.lineHeight * 2,
        "center"
    );
    documentProperties.doc.text(
        "SWSS/ERS XREF OBJECTIVE QUALITY EVIDENCE REPORT",
        docWidth / 2,
        documentProperties.lineHeight * 3,
        "center"
    );

    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 4,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "INFO FOR XREF: " + headerInfo.xref,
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
    let er1 = headerInfo.drawing;
    if (sequenceInfo.er1 !== "" && sequenceInfo.er1 !== null && sequenceInfo.er1 !== undefined) {
        er1 = sequenceInfo.er1
    }

    //General Info
    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },
        head: [[{
            content: "INFORMATION",
            colSpan: 5
        },]],
        body: [
            [
                "LEAD TRADE: " + sequenceInfo.leadTrade,
                "PART1#: " + sequenceInfo.part1,
                "PART2#: " + sequenceInfo.part2,
                "VT: " + sequenceInfo.vtNdt,
                "RT: " + sequenceInfo.rt
            ],
            [
                "ORDER: " + sequenceInfo.order,
                "THICKNESS1/PIPESIZE: " + sequenceInfo.thickness1,
                "THICKNESS2/WALLDMT: " + sequenceInfo.thickness2,
                "VT ROOT: " + sequenceInfo.vtroot,
                "RT DEG:" + sequenceInfo.rtdeg
            ],
            [
                "PARENT PART: " + sequenceInfo.parentPart,
                "MATERIAL TYPE 1: " + sequenceInfo.matlType1,
                "MATERIAL TYPE 2: " + sequenceInfo.matlType2,
                "VT FINAL: " + sequenceInfo.vtfinal,
                "UT: " + sequenceInfo.ut
            ],
            [
                "QUANTITY: " + sequenceInfo.quantity,
                "UF MATERIAL TYPE 1: " + sequenceInfo.ufMatlType1,
                "UF MATERIAL TYPE 2: " + sequenceInfo.ufMatlType2,
                "MT: " + sequenceInfo.mtNdt,
                "JSI REMARKS 1: " + sequenceInfo.jsiRemarks1,
            ],
            [
                "WELD SPEC: " + sequenceInfo.weldSpec,
                "MAT LVL 1: " + sequenceInfo.matlLevel1,
                "MAT LVL 2: " + sequenceInfo.matlLevel2,
                "MT ROOT: " + sequenceInfo.mtroot,
                "JSI REMARKS 2: " + sequenceInfo.jsiRemarks2
            ],
            [
                "NQC/NON: " + sequenceInfo.nqcnon,
                "JOINT MIC LEVEL:" + sequenceInfo.jointMicLevel,
                "ER 1/LIA 1/DET DWG: " + sequenceInfo.er1,
                "MT FINAL: " + sequenceInfo.mtfinal,
                "JSI REMARKS 3: " + sequenceInfo.jsiRemarks3
            ],
            [
                "JOINT DESIGN: " + sequenceInfo.jointDesignation,
                "SECONDARY ID: " + sequenceInfo.secondaryId,
                "ER2/LIA2: " + sequenceInfo.er2,
                "PT: " + sequenceInfo.ptNdt,
                "SPECIAL ATTRIBUTE 1: " + sequenceInfo.textAttr1,
            ],
            [
                "JOINT TYPE: " + sequenceInfo.jointType,
                "SEC ID EXT: " + sequenceInfo.secondaryIdExt,
                "ER3/LIA3: " + sequenceInfo.er3,
                "PT ROOT: " + sequenceInfo.ptroot,
                "SPECIAL ATTRIBUTE 2: " + sequenceInfo.textAttr2,
            ],
            [
                "JOINT REV: " + sequenceInfo.jointRev,
                "SWSS STATUS: " + sequenceInfo.swssStatus,
                "ER4/LIA4: " + sequenceInfo.er4,
                "PT FINAL: " + sequenceInfo.ptfinal,
                "SPECIAL ATTRIBUTE 3: " + sequenceInfo.textAttr3,
            ],
            [
                "IC1: " + sequenceInfo.ic1,
                "ERS STATUS: " + sequenceInfo.openStatus,
                "FR1: " + sequenceInfo.fr1,
                "",//"5X: ",
                "SPECIAL ATTRIBUTE 4: " + sequenceInfo.textAttr4,
            ],
            [
                "IC2: " + sequenceInfo.ic2,
                "CPJ STATUS: " + sequenceInfo.cpjStatus,
                "FR2: " + sequenceInfo.fr2,
                "5X ROOT: " + sequenceInfo.fiveXroot,
                "ADDITIONAL REQUIREMENTS: " + sequenceInfo.additionalReq,
            ],
            [
                "SUBSAFE: " + sequenceInfo.subSafe,
                "NEXT JOB: " + sequenceInfo.nextJob,
                "LOC: " + sequenceInfo.loc,
                "5X FINAL: " + sequenceInfo.fiveXfinal,
                "SYSTEM TYPE: " + sequenceInfo.systemType,
            ],
            [
                "DSS-SOC: " + sequenceInfo.dsssoc,
                "SAT DATE: " + sequenceInfo.satDate,
                "LEVEL: " + sequenceInfo.jointMicLevel,
                "INTERMEDIATE: " + sequenceInfo.intermediate,
            ],
        ]
    });
}