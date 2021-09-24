import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React, { useState } from "react";
import CustomButton from "../customShared/CustomButton";
import axios from "axios";
import notify, { ERROR } from "../alerts/notifier";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { domainToASCII } from "url";
import { P2_WELDINT_OR_FINAL } from "../../Constants"
import { convertUTCDateToLocalDate } from "../helpers/cpjUtils"

function parseAllComments(ersComments, cpjComments) {
    const comments = [];
    parseERSComments(comments, ersComments)
    parseCPJComments(comments, cpjComments)
    function sortFunction(a, b) {
        if (a[1] === b[1]) {
            return 0
        }
        else {
            return (a[1] < b[1] ? -1 : 1)
        }
    }
    comments.sort(sortFunction)
    checkForProcessOrDeficiency(comments)
    return comments
}

function parseERSComments(comments, ersComments) {
    //parse comments into table array

    for (let i = 0; i < ersComments.length; i++) {
        const sequence = ersComments[i].sequence;
        const badge = ersComments[i].badge;
        const comment = ersComments[i].comment;
        const date = convertUTCDateToLocalDate(new Date(ersComments[i].date));
        const dept = ersComments[i].dept;
        const name = ersComments[i].name;

        const newLine = [
            comment,
            sequence.trim(),
            badge.trim(),
            date.trim(),
            dept.trim(),
            name.trim()
        ];
        comments.push(newLine);

    }
}
function parseCPJComments(comments, cpjComments) {
    //parse CPJ comments
    for (let i = 0; i < cpjComments.length; i++) {
        const badge = cpjComments[i].badge;
        const comment = cpjComments[i].comments;
        const date = convertUTCDateToLocalDate(new Date(cpjComments[i].dateTime));
        const dept = cpjComments[i].department;
        const name = cpjComments[i].username;
        const sequence = cpjComments[i].xrefSeq;
        const deficiencyCode = cpjComments[i].deficiencyCode;
        const deficiencyDescription = cpjComments[i].deficiencyDescription;
        const processCode = cpjComments[i].processCode;
        const processDescription = cpjComments[i].processDescription;

        const newLine = [
            comment,
            sequence.trim(),
            badge.trim(),
            date.trim(),
            dept.trim(),
            name.trim(),
            deficiencyCode,
            deficiencyDescription,
            processCode,
            processDescription
        ];
        comments.push(newLine);

        /*if (deficiencyCode !== undefined && deficiencyCode !== "") {
            const extraLine = [
                "",
                "Deficiency Code: " + deficiencyCode,

            ]

        }*/
    }
}

function checkForProcessOrDeficiency(comments) {
    for (let i = 0; i < comments.length; i++) {
        let spliceModifier = 0
        if (comments[i][8] !== null && comments[i][8] !== undefined && comments[i][8] !== "") {
            //processcode
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Process Code:", styles: { halign: 'right' } }, comments[i][8]])
            spliceModifier++
        }
        if (comments[i][9] !== null && comments[i][9] !== undefined && comments[i][9] !== "") {
            //processdescription
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Process Description:", styles: { halign: 'right' } }, comments[i][9]])
            spliceModifier++
        }
        if (comments[i][6] !== null && comments[i][6] !== undefined && comments[i][6] !== "") {
            //deficiencycode
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Deficiency Code:", styles: { halign: 'right' } }, comments[i][6]])
            spliceModifier++
        }
        if (comments[i][7] !== null && comments[i][7] !== undefined && comments[i][7] !== "") {
            //deficiencydescription
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Deficiency Description:", styles: { halign: 'right' } }, comments[i][7]])
            spliceModifier++
        }
    }
}

function parseWeldProcedures(allSeqWeldProcs, sequence) {
    //parse weldProcs into table array

    const weldProcs = [];
    for (let k = 0; k < allSeqWeldProcs.length; k++) {
        if (sequence.trim() === allSeqWeldProcs[k].xrefSequence.trim()) {
            const weldProcedure = allSeqWeldProcs[k].weldProcedures.weldProcedure
            if (weldProcedure) {
                for (let i = 0; i < weldProcedure.length; i++) {
                    const sel = weldProcedure[i].wp_selected;
                    const techSheet = weldProcedure[i].wp_tech_sht;
                    const rev = weldProcedure[i].wp_revision;
                    const elect = weldProcedure[i].wp_consum;
                    const proc = weldProcedure[i].wp_proc;
                    const pos1 = weldProcedure[i].wp_pos1;
                    const pos2 = weldProcedure[i].wp_pos2;
                    const pos3 = weldProcedure[i].wp_pos3;
                    const pos4 = weldProcedure[i].wp_pos4;
                    const pos5 = weldProcedure[i].wp_pos5;
                    const pos6 = weldProcedure[i].wp_pos6;

                    const newLine = [
                        sel.trim(),
                        techSheet.trim(),
                        rev.trim(),
                        elect.trim(),
                        proc.trim(),
                        pos1.trim(),
                        pos2.trim(),
                        pos3.trim(),
                        pos4.trim(),
                        pos5.trim(),
                        pos6.trim()
                    ];
                    weldProcs.push(newLine);
                }
            }
            break
        }
    }
    return weldProcs
}
function getWeldLayer(oqes) {
    let layer = 0
    for (let j = 0; j < oqes.length; j++) {
        const oqeName = oqes[j].id.name
        if (oqeName === "WELD_LAYER") {
            layer = oqes[j].value
            break
        }
    }
    return layer
}

function nullCheck(field) {
    if (field === null || field === undefined) {
        field = ""
    }
}

function parseSignatures(cpjSignatures, sequence) {
    //parse signatures
    const signatures = []
    let j = 1;
    for (let i = 0; i < cpjSignatures.length; i++) {
        const rawSignatures = cpjSignatures[i].signature
        const oqes = cpjSignatures[i].oqes

        const xrefSeq = rawSignatures.xrefSeq
        if (xrefSeq.trim() === sequence.trim()) {
            let routingType = rawSignatures.routingType
            if (routingType === P2_WELDINT_OR_FINAL) {
                //get the weld layer and append it to the end of the routing type
                const layer = " - Layer " + getWeldLayer(oqes)
                routingType += layer
            }
            else if(routingType === "PLY LAYER" || routingType === "PLY CHECK"){
                const layer = " - Layer " + rawSignatures.subRoute
                routingType += layer
            }
            const adminSignType = rawSignatures.adminSignType
            const sigBadge = rawSignatures.badge
            const changeNumber = rawSignatures.changeNumber
            // 
            let comments = rawSignatures.comments
            if (comments === null || comments === undefined) {
                comments = ""
            }
            //const correctiveSignerBadge = rawSignatures.correctiveSignerBadge
            //const correctiveSignerId = rawSignatures.correctiveSignerId
            const dateTime = convertUTCDateToLocalDate(new Date(rawSignatures.dateTime))
            const id = rawSignatures.id
            let kicked = rawSignatures.kicked
            if (kicked === null || kicked === undefined) {
                kicked = ""
            }
            let rawModifiedTime = rawSignatures.modifiedTime
            if (rawModifiedTime === null || rawModifiedTime === undefined) {
                rawModifiedTime = ""
            }
            let modifiedTime = ""
            if (rawModifiedTime.trim() !== "") {
                modifiedTime = convertUTCDateToLocalDate(new Date(rawModifiedTime))
            }
            //const pending = rawSignatures.pending
            const signType = rawSignatures.signType
            //const subRoute = rawSignatures.subRoute
            const username = rawSignatures.username
            //const xrefId = rawSignatures.xrefId

            const newLine = [
                { content: j, styles: { fontStyle: 'bold' } },
                { content: routingType, styles: { fontStyle: 'bold' } },
                { content: signType, styles: { fontStyle: 'bold' } },
                { content: kicked, styles: { fontStyle: 'bold' } },//
                { content: comments, styles: { fontStyle: 'bold' } },//
                { content: username, styles: { fontStyle: 'bold' } },
                { content: sigBadge, styles: { fontStyle: 'bold' } },
                { content: dateTime, styles: { fontStyle: 'bold' } },
                { content: modifiedTime, styles: { fontStyle: 'bold' } }
            ]
            signatures.push(newLine)
            j++
            //130 characters across to work with
            const totalOQEs = []
            if (oqes.length > 0) {
                const OQELabel = ["", { content: "OQES:", styles: { halign: 'right' } }]
                totalOQEs.push(OQELabel)
                if (oqes.length > 1) {
                    for (let k = 1; k < Math.ceil(oqes.length / 3); k++) {
                        const oqeLine = ["", ""]
                        totalOQEs.push(oqeLine)
                    }
                }
                let line = 0

                for (let j = 0; j < oqes.length; j++) {
                    const oqeName = oqes[j].id.name
                    const oqeSignatureId = oqes[j].id.signatureId
                    const value = oqes[j].value

                    const newLine = totalOQEs[line]
                    newLine.push({
                        content: oqeName + ": " + value,
                        colSpan: 2
                    })
                    if ((j + 1) % 3 === 0) {
                        line++
                    }
                }
                for (let k = 0; k < totalOQEs.length; k++) {
                    const newLine = totalOQEs[k]
                    signatures.push(newLine)
                }
            }
        }
    }
    return signatures
}
function parseRoutingsSummary(cpjRoutings, sequence) {
    // parse routings 

    const routings = []
    //const cpjRoutings = cpjRoutings.routingsSummary
    for (let i = 0; i < cpjRoutings.length; i++) {
        const xrefSeq = cpjRoutings[i].xrefSeq
        if (sequence.trim() === xrefSeq.trim()) {
            const activated = cpjRoutings[i].activated;
            const creationDate = convertUTCDateToLocalDate(new Date(cpjRoutings[i].creationDate));
            const currentRouting = cpjRoutings[i].currentRouting;
            const details = cpjRoutings[i].details;
            const displayOrder = cpjRoutings[i].displayOrder;
            const hull = cpjRoutings[i].hull;
            const processType = cpjRoutings[i].processType
            const routingType = cpjRoutings[i].routingType
            const status = cpjRoutings[i].status
            const xrefId = cpjRoutings[i].xrefId

            const newLine = [
                routingType,
                status,
                currentRouting
            ];
            routings.push(newLine);
        }

    }
    return routings
}

function createInfoPage(documentProperties, headerInfo, sequenceInfo, currentSequence) {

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
                "RT DEG:" + sequenceInfo.rtDeg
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

function createWeldProceduresPage(documentProperties, headerInfo, currentSequence, weldProcs) {
    documentProperties.doc.addPage("a4", "p");
    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "WELD PROCEDURES FOR XREF: " + headerInfo.xref,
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

    //Weld Procedures Tabel
    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [
            [
                "",
                "",
                "",
                "",
                "",
                { content: "POSITION", colSpan: 6, styles: { halign: 'center' } }
            ],
            [
                "ACT",
                "TECHNIQUE SHEET",
                "REV",
                "ELECTRODE",
                "PROCEDURE",
                "1",
                "2",
                "3",
                "4",
                "5",
                "6"
            ]
        ],
        body: weldProcs
    });
}

function createRoutingsSummaryPage(documentProperties, headerInfo, currentSequence, routings) {
    documentProperties.doc.addPage("a4", "p");
    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "ROUTING SUMMARY FOR XREF: " + headerInfo.xref,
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

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [["ROUTING", "STATUS", "CURRENT ROUTING"]],
        body: routings
    });
}

function createRoutingsSignaturesPage(documentProperties, headerInfo, currentSequence, signatures) {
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

        head: [["", "ROUTING", "ST", "STATUS", "COMMENTS", "ES NAME", "BADGE", "DATE SIGNED", "MODIFIED"]],
        body: signatures
    });
}

function createCommentsPage(documentProperties, headerInfo, currentSequence, comments) {
    //Comments Tabel
    documentProperties.doc.addPage("a4", "p");

    documentProperties.doc.autoTable({
        startY: documentProperties.lineHeight * 2,
        headStyles: { fontStyle: 'bold', halign: 'center', fontSize: 16, fillColor: "#103859" },
        bodyStyles: { fontStyle: 'bold', halign: 'center', fontSize: 12, textColor: "000000" },
        head: [[{
            content: "COMMENTS FOR XREF: " + headerInfo.xref,
            colSpan: 4
        }]],
        body: [
            [
                "HULL: " + headerInfo.hull,
                "DRAWING: " + headerInfo.drawing,
                "REV: " + headerInfo.rev,
                "JOINT: " + headerInfo.jointNum
            ],
        ]
    });

    documentProperties.doc.autoTable({
        startY: documentProperties.doc.lastAutoTable.finalY + 10,
        headStyles: { fontStyle: 'bold', halign: 'left', fontSize: 10, fillColor: "#ffffff", textColor: "000000" },
        bodyStyles: { fontSize: 6, textColor: "000000" },

        head: [["COMMENT", "SEQUENCE", "BADGE", "DATE", "DEPT", "NAME"]],
        body: comments
    });
}

function addDateAndPageHeader(documentProperties, today, userInfo) {
    //const dateCreated = today.toDateString();
    //const timeCreated = today.toLocaleTimeString();
    //const utcDate = today.getUTCDate()

    const convertedDate = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: '2-digit', day: '2-digit', year: 'numeric', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }).format(today)

    //after all the datat has been writen
    //add the page numbering at the top right
    const pageInfo = documentProperties.doc.internal.getCurrentPageInfo();
    const totalPages = pageInfo.pageNumber;
    const username = userInfo.givenname + " " + userInfo.surname
    const badgeNumber = userInfo.badge
    for (let i = 0; i < totalPages; i++) {
        documentProperties.doc.setPage(i + 1);
        const docWidth = documentProperties.doc.internal.pageSize.getWidth();
        documentProperties.doc.setFontSize(10);
        documentProperties.doc.setFont("Helvetica");
        documentProperties.doc.text(
            "Page " + (i + 1) + " of " + totalPages,
            docWidth - 30,
            documentProperties.lineHeight
        );
        //documentProperties.doc.text("NAME: " + username + " BADGE NUMBER: " + badgeNumber, docWidth / 2, documentProperties.lineHeight, "center");
        documentProperties.doc.text(convertedDate, documentProperties.leftMargin, documentProperties.lineHeight);
    }
}

function GeneratePDF(userInfo, ersInfo, ersWeldProcedures, ersComments, cpjSignatures, cpjGatherAllData, drawing, hull, jointNum, rev, sequence, xref, nextJob, extraDetails, allCPJSignatures, allCPJRoutingsSummary, allSeqERSInfo, allSeqWeldProcs) {
    const today = new Date();
    const rawCPJComments = cpjGatherAllData.comments

    //document constants
    let doc = new jsPDF('portrait');

    const leftMargin = 5;
    const lineHeight = 10;
    const docWidth = doc.internal.pageSize.getWidth();
    const docHeight = doc.internal.pageSize.getHeight();
    const tab = "    ";
    const documentProperties = {
        doc: doc,
        leftMargin: leftMargin,
        lineHeight: lineHeight,
        docWidth: docWidth,
        docHeight: docHeight,
        tab: tab
    }
    doc.deletePage(1)

    const headerInfo = {
        xref: xref,
        hull: hull,
        drawing: drawing,
        rev: rev,
        jointNum: jointNum
    }

    const allSequences = []

    function sortFunction(a, b) {
        if (a === b) {
            return 0
        }
        else {
            return (a > b ? -1 : 1)
        }
    }

    for (let i = 0; i < allSeqERSInfo.length; i++) {
        const currentSequence = allSeqERSInfo[i].xrefSequence
        allSequences.push(currentSequence/*parseInt(currentSequence, 10)*/)
    }

    allSequences.sort(sortFunction)

    for (let j = 0; j < allSequences.length; j++) {
        const currentSequence = allSequences[j]
        createInfoPage(documentProperties, headerInfo, allSeqERSInfo[j].info, currentSequence)
        const weldProcedures = parseWeldProcedures(allSeqWeldProcs, currentSequence)
        createWeldProceduresPage(documentProperties, headerInfo, currentSequence, weldProcedures)
        const routingSummary = parseRoutingsSummary(allCPJRoutingsSummary, currentSequence)
        createRoutingsSummaryPage(documentProperties, headerInfo, currentSequence, routingSummary)
        const signatures = parseSignatures(allCPJSignatures, currentSequence)
        createRoutingsSignaturesPage(documentProperties, headerInfo, currentSequence, signatures)
    }
    const comments = parseAllComments(ersComments, rawCPJComments)
    createCommentsPage(documentProperties, headerInfo, 0, comments)
    addDateAndPageHeader(documentProperties, today, userInfo)



    console.log("DATA URL NEW WINDOW")
    //document output
    //doc.save("testPDF" + '_' + dateCreated + '.pdf')
    doc.output("dataurlnewwindow", { filename: xref + "_report.pdf" });
};





export default GeneratePDF