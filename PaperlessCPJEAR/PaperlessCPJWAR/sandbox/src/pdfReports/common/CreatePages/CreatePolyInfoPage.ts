import {DocumentProperties, ErsInfo, HeaderInfo, PolyRequirements} from "../../../model";


export default function createPolyInfoPage(documentProperties: DocumentProperties, headerInfo: HeaderInfo,
                                           sequenceInfo: ErsInfo, polyInstallReq: PolyRequirements,
                                           currentSequence: string, stoplightStatus?: string) {

    //const pageInfo = documentProperties.doc.internal.getCurrentPageInfo();
    //const pageNumber = pageInfo.pageNumber;
    //(stoplightStatus === "NA") && (stoplightStatus = "--");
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
    const stopLightVerification = stoplightStatus ? (stoplightStatus) : "";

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
                "NEXT JOB: " + sequenceInfo.nextJob,
                "DESIGN SPACE T1: " + polyInstallReq.designSpace1,


            ],
            [
                "ORDER: " + sequenceInfo.order,
                "PART2#: " + sequenceInfo.part2,
                "SWSS STATUS: " + sequenceInfo.swssStatus,
                "MINIMUM NEUTRON SHLD THK T1:" + polyInstallReq.minNeutronShieldThickness1


            ],
            [
                "PARENT PART: " + sequenceInfo.parentPart,
                "PART 3: " + sequenceInfo.part3,
                "ERS STATUS: " + sequenceInfo.openStatus,
                "NO. OF SPACER WASHER LAYERS T1: " + polyInstallReq.washerLayers1


            ],
            [
                "SYSTEM TYPE: " + sequenceInfo.systemType,
                "SECONDARY ID: " + sequenceInfo.secondaryId,
                "SAT DATE: " + sequenceInfo.satDate,
                "DESIGN SPACE T2: " + polyInstallReq.designSpace2

            ],
            [
                "ER 1/LIA 1/DET DWG: " + sequenceInfo.er1,
                "SEC ID EXT: " + sequenceInfo.secondaryIdExt,
                "",
                "MINIMUM NEUTRON SHLD THK T2: " + polyInstallReq.minNeutronShieldThickness2
            ],
            [
                "NQC/NON: " + sequenceInfo.nqcnon,
                "REMARKS: " + polyInstallReq.remarks,
                "",
                "NO. OF SPACER WASHER LAYERS T2: " + polyInstallReq.washerLayers2

            ],
            [
                "NUC T: " + sequenceInfo.systemType,
                "ADDITIONAL REQUIREMENTS: " + sequenceInfo.additionalReq,
                "",
                "DESIGN SPACE T3: " + polyInstallReq.designSpace3

            ],
            [
                "FR1: " + sequenceInfo.fr1,
                "IC1: " + sequenceInfo.ic1,
                "",
                "MINIMUM NEUTRON SHLD THK T3: " + polyInstallReq.minNeutronShieldThickness3

            ],
            [
                "FR2: " + sequenceInfo.fr2,
                "IC2: " + sequenceInfo.ic2,
                "",
                "NO. OF SPACER WASHER LAYERS T3: " + polyInstallReq.washerLayers3

            ],
            [
                "WAD-1: " + sequenceInfo.wad1,
                "ER 1/LIA 1/DET DWG: " + sequenceInfo.er1,
                "",
                "REMARKS: " + polyInstallReq.remarks
            ],
            [
                "WAD-2: " + sequenceInfo.wad2,
                "ER2/LIA2: " + sequenceInfo.er2,
                "",
                "INSTALLATION METHOD: " + polyInstallReq.installMethod

            ],
            [
                "LOC: " + sequenceInfo.loc,
                "ER3/LIA3: " + sequenceInfo.er3,
                "",
                "PPC: " + polyInstallReq.ppcCode

            ],
            [
                "LEVEL: " + sequenceInfo.level,
                "ER4/LIA4: " + sequenceInfo.er4,
                "",
                "POLY STOP LIGHT STATUS: " + stopLightVerification
            ],
        ]
    });
}