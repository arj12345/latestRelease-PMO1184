

export default function createLeadInfoPage(documentProperties, headerInfo, sequenceInfo, leadInstallReq, currentSequence) {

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
        "GENERAL DYNAMICS ELECTRIC BOAT DIVISION",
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
    let er1 = headerInfo.drawing
    if (sequenceInfo.er1 !== "" && sequenceInfo.er1 !== null && sequenceInfo.er1 !== undefined) {
        er1 = sequenceInfo.er1
    }

    //General Info
    if (leadInstallReq) {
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
                    "PARENT PART: " + sequenceInfo.parentPart,
                    "PANEL NO.: " + leadInstallReq.panelNum,
                    "SIDE 1 DETIAL NO.: " + leadInstallReq.side1DetailNum,
                ],
                [
                    "ORDER: " + sequenceInfo.order,
                    "PART 1: " + sequenceInfo.part1,
                    "CAST LEAD THICKNESS: " + leadInstallReq.castLeadThickness,
                    "SIDE 1 JOINT URFACE INDEX:" + leadInstallReq.side1Jsi


                ],
                [
                    "SYSTEM TYPE: " + sequenceInfo.systemType,
                    "PART 2: " + sequenceInfo.part2,
                    "TELLURIUM ALLOY LEAD THICKNESS: " + leadInstallReq.teAlloyLeadThickness,
                    "SIDE 2 DETAIL NO.: " + leadInstallReq.side2DetailNum


                ],
                [
                    "NQC/NON: " + sequenceInfo.nqcnon,
                    "PART 3: " + sequenceInfo.part3,
                    "EXCLUSION OF INSPECTION PANEL SIDE: " + leadInstallReq.exclusionInspPanelSide,
                    "SIDE 2 JOINT SURFACE INDEX: " + leadInstallReq.side2Jsi

                ],
                [
                    "QUANTITY: " + leadInstallReq.quantity,
                    "SECONDARY ID: " + sequenceInfo.secondaryId,
                    "CHANGE DOC: " + leadInstallReq.changeDoc,
                    "SIDE 3 DETAIL NO.: " + leadInstallReq.side3DetailNum
                ],
                [
                    "FR-1: " + sequenceInfo.fr1,
                    "SEC ID EXT: " + sequenceInfo.secondaryIdExt,
                    "LAST MOD USER: " + leadInstallReq.lastModUser,
                    "SIDE 3 JOINT SURFACE INDEX: " + leadInstallReq.side3Jsi

                ],
                [
                    "WAD-1: " + sequenceInfo.wad1,
                    "IC1: " + sequenceInfo.ic1,
                    "LAST MOD DATE: " + leadInstallReq.lastModDate,
                    "SIDE 4 DETAIL NO.: " + leadInstallReq.side4DetailNum
                ],
                [
                    "FR-2: " + sequenceInfo.fr2,
                    "IC2: " + sequenceInfo.ic2,
                    "COMMENT: " + leadInstallReq.comment,
                    "SIDE 4 JOINT SURFACE INDEX: " + leadInstallReq.side4Jsi

                ],
                [
                    "WAD-2: " + sequenceInfo.wad2,
                    "ER1/LIA1/DET DWG: " + sequenceInfo.er1 ? sequenceInfo.er1 : sequenceInfo.drawing,
                    "",
                    "SIDE 5 DETAIL NO.: " + leadInstallReq.side5DetailNum

                ],
                [
                    "LOC: " + sequenceInfo.loc,
                    "ER/LIA 2: " + sequenceInfo.er2,
                    "NEXT JOB: " + sequenceInfo.nextJob,
                    "SIDE 5 JOINT SURFACE INDEX: " + leadInstallReq.side5Jsi
                ],
                [
                    "LEVEL: " + sequenceInfo.level,
                    "ER2/LIA 3: " + sequenceInfo.er3,
                    "SWSS STATUS: " + sequenceInfo.swssStatus,
                    "SIDE 6 DETAIL NO.: " + leadInstallReq.side6DetailNum

                ],
                [
                    "SHEET: " + sequenceInfo.sheet,
                    "ER3/LIA 4: " + sequenceInfo.er4,
                    "ERS STATUS: " + sequenceInfo.openStatus,
                    "SIDE 6 JOINT SURFACE INDEX: " + leadInstallReq.side6Jsi

                ],
                [
                    "ZONE: " + sequenceInfo.zone,
                    "NDT-VT: " + sequenceInfo.vtNdt,
                    "SAT DATE: " + sequenceInfo.satDate,
                    "REMARKS: " + leadInstallReq.remarks
                ],
                [
                    "ADDITIONAL REQUIREMENTS: " + sequenceInfo.additionalReq,
                    "",
                    "",
                    ""
                ]
            ]
        });
    } else { //In case lead install data is missing it shouldn't crash the report.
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
                    "PARENT PART: " + sequenceInfo.parentPart,
                    "PANEL NO.: " ,
                    "SIDE 1 DETIAL NO.: ",
                ],
                [
                    "ORDER: " + sequenceInfo.order,
                    "PART 1: " + sequenceInfo.part1,
                    "CAST LEAD THICKNESS: " ,
                    "SIDE 1 JOINT URFACE INDEX:" 


                ],
                [
                    "SYSTEM TYPE: " + sequenceInfo.systemType,
                    "PART 2: " + sequenceInfo.part2,
                    "TELLURIUM ALLOY LEAD THICKNESS: " ,
                    "SIDE 2 DETAIL NO.: "


                ],
                [
                    "NQC/NON: " + sequenceInfo.nqcnon,
                    "PART 3: " + sequenceInfo.part3,
                    "EXCLUSION OF INSPECTION PANEL SIDE: " ,
                    "SIDE 2 JOINT SURFACE INDEX: " 

                ],
                [
                    "QUANTITY: " ,
                    "SECONDARY ID: " + sequenceInfo.secondaryId,
                    "CHANGE DOC: ",
                    "SIDE 3 DETAIL NO.: " 
                ],
                [
                    "FR-1: " + sequenceInfo.fr1,
                    "SEC ID EXT: " + sequenceInfo.secondaryIdExt,
                    "LAST MOD USER: " ,
                    "SIDE 3 JOINT SURFACE INDEX: " 

                ],
                [
                    "WAD-1: " + sequenceInfo.wad1,
                    "IC1: " + sequenceInfo.ic1,
                    "LAST MOD DATE: " ,
                    "SIDE 4 DETAIL NO.: " 
                ],
                [
                    "FR-2: " + sequenceInfo.fr2,
                    "IC2: " + sequenceInfo.ic2,
                    "COMMENT: " ,
                    "SIDE 4 JOINT SURFACE INDEX: " 

                ],
                [
                    "WAD-2: " + sequenceInfo.wad2,
                    "ER1/LIA1/DET DWG: " + sequenceInfo.er1 ? sequenceInfo.er1 : sequenceInfo.drawing,
                    "",
                    "SIDE 5 DETAIL NO.: " 

                ],
                [
                    "LOC: " + sequenceInfo.loc,
                    "ER/LIA 2: " + sequenceInfo.er2,
                    "NEXT JOB: " + sequenceInfo.nextJob,
                    "SIDE 5 JOINT SURFACE INDEX: "
                ],
                [
                    "LEVEL: " + sequenceInfo.level,
                    "ER2/LIA 3: " + sequenceInfo.er3,
                    "SWSS STATUS: " + sequenceInfo.swssStatus,
                    "SIDE 6 DETAIL NO.: " 

                ],
                [
                    "SHEET: " + sequenceInfo.sheet,
                    "ER3/LIA 4: " + sequenceInfo.er4,
                    "ERS STATUS: " + sequenceInfo.openStatus,
                    "SIDE 6 JOINT SURFACE INDEX: " 

                ],
                [
                    "ZONE: " + sequenceInfo.zone,
                    "NDT-VT: " + sequenceInfo.vtNdt,
                    "SAT DATE: " + sequenceInfo.satDate,
                    "REMARKS: " 
                ],
                [
                    "ADDITIONAL REQUIREMENTS: " + sequenceInfo.additionalReq,
                    "",
                    "",
                    ""
                ]
            ]
        });
    }
}