import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React, { useState } from "react";
import CustomButton from "../customShared/CustomButton";
import axios from "axios";
import notify, { ERROR } from "../alerts/notifier";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { domainToASCII } from "url";

function GeneratePDF(userInfo, ersInfo, ersWeldProcedures, ersComments, cpjSignatures, cpjGatherAllData, drawing, hull, jointNum, rev, sequence, xref, nextJob, extraDetails, allCPJSignatures,  allCPJRoutingsSummary, allSeqERSInfo) {

    debugger
    //const [jsonComments, setCommentsJSON] = React.useState(null);
    //const [jsonERSData, setJsonERSData] = React.useState(null);

    /*const openPDFWhenReady = () => {
        if (jsonComments && jsonERSData) {
            openReportPDF();
        }
    }*/

    //const openReportPDF = () => {
    //response is the raw json object. take the data out of that
    /*console.log(jsonERSData);
    //test xref 9BP5G
    //console.log(
    //  "Bunch of JSON data to be passed to PDF.  " + jsonData
    //);
    console.log("Now setup, generate and show PDF!");

    console.log(
        "Bunch of ERS JSON data to be passed to PDF.  " +
        JSON.stringify(jsonERSData.data)
    );

    console.log("CPJ Comments **************************************");
    console.log(jsonComments);

    // alert(JSON.stringify(response.data));
    console.log("ERS get all Data completed now get CPJ information.");

    // const cpjcomments = getCPJComments(xref);
    // console.log(cpjcomments)*/


    const today = new Date();
    const dateCreated = today.toDateString();
    const timeCreated = today.toLocaleTimeString();

    //all of this will have to be done for each sequence

    //json parsing

    /*//const data = jsonERSData.data;
    //const info = data.Info;
    //const rawComments = data.comments;
    const drawing = data.drawing;//+
    const hull = data.hull;//+
    const jointNum = data.jointNum;//+
    const mechJoint = data.mechJoint;
    const nextJob = data.nextJob;
    const rev = data.rev;//+
    //const routings = data.routings;
    const sequence = data.sequence;
    const rawWeldProcs = data.weldProcs;
    const xref = data.xref;//+*/

    //parse info
    const additionalReq = ersInfo.additionalReq;
    const dsssoc = ersInfo.dsssoc;//+
    //missing DET DWG/LIA 1
    const detDwglia1 = ""
    const er1 = ersInfo.er1;//+
    const er2 = ersInfo.er2;
    const er3 = ersInfo.er3;
    const er4 = ersInfo.er4;
    //const fillet = ersInfo.fillet;
    //const fillet2 = ersInfo.fillet2;
    const fiveXfinal = ersInfo.fiveXfinal;
    const fiveXroot = ersInfo.fiveXroot;
    //not sure which fiveX they want. root or final
    const fr1 = ersInfo.fr1;//+
    const fr2 = ersInfo.fr2;//+
    const grindFlush = ersInfo.grindFlush;
    const ic1 = ersInfo.ic1;//+
    const ic2 = ersInfo.ic2;//+
    const intermediate = extraDetails.intermediate
    const jointDesignation = ersInfo.jointDesignation;//is this the same as Joint Design?
    //missing Joint Rev
    const jointRev = ""
    //missing Joint MIC Level
    const jointMICLevel = ""
    //missing Joint Type
    const jointType = ""
    const jsiRemarks1 = ersInfo.jsiRemarks1;//+
    const jsiRemarks2 = ersInfo.jsiRemarks2;//+
    const jsiRemarks3 = ersInfo.jsiRemarks3;//+
    const leadTrade = ersInfo.leadTrade;//+
    const loc = ersInfo.loc;//+
    //missing LIA 2 through 4
    const lia1 = ""
    const lia2 = ""
    const lia3 = ""
    const lia4 = ""
    //missing Level
    const level = ""
    //missing L/T
    const lt = ""
    //const mtdelay = ersInfo.mtdelay;
    const mtDelay = ""
    const mtfinal = ersInfo.mtfinal;
    const mtroot = ersInfo.mtroot;
    //Not sure which MT they want. Root or Final
    const matType1 = extraDetails.matlType1
    const matType2 = extraDetails.matlType2
    const matLvl1 = extraDetails.matlLevel1
    const matLvl2 = extraDetails.matlLevel2

    const nqcnon = ersInfo.nqcnon;//+
    //missing NCC/NON
    const order = ersInfo.order;//+
    const parentPart = ersInfo.parentPart;//+
    const part1 = ersInfo.part1;//+
    const part2 = ersInfo.part2;//+
    const part3 = ersInfo.part3;
    const ptfinal = ersInfo.ptfinal;
    const ptroot = ersInfo.ptroot;
    //not sure which PT they want. Root or Final
    const quantity = ersInfo.quantity;//+
    const rt = ersInfo.rt;//+
    const rtDeg = extraDetails.rtdeg
    //missing SAT
    const sat = ""
    const satDate = extraDetails.satDate
    const secondaryId = ersInfo.secondaryId;//+
    const secondaryIdExt = ersInfo.secondaryIdExt;//+
    const sheet = ersInfo.sheet;//+
    const subSafe = ersInfo.subSafe;//+
    const systemType = ersInfo.systemType;//+
    //is system type the same is SYS?
    const thk1PipeSize = extraDetails.thickness1
    const thk2WallDmt = extraDetails.thickness2
    //const subsafe = extraDetails.subSafe
    //missing SPCL ATTR 1 through 4
    const spclAttr1 = ""
    const spclAttr2 = ""
    const spclAttr3 = ""
    const spclAttr4 = ""

    const ut = ersInfo.ut;//+
    const vtfinal = ersInfo.vtfinal;//+
    const vtroot = ersInfo.vtroot;
    //not sure which they want. Root or final
    const weldSpec = ersInfo.weldSpec;//+
    const infoXref = ersInfo.xref;
    const zone = ersInfo.zone;//+
    const cpjStatus = extraDetails.cpjStatus
    const badge = extraDetails.badge
    const date = extraDetails.date
    const name = extraDetails.name

    //parse comments into table array
    const comments = [];
    for (let i = 0; i < ersComments.length; i++) {
        const badge = ersComments[i].badge;
        const comment = ersComments[i].comment;
        const date = ersComments[i].date;
        const dept = ersComments[i].dept;
        const name = ersComments[i].name;
        const sequence = ersComments[i].sequence;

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
    const rawCPJComments = cpjGatherAllData.comments

    //parse CPJ comments
    for (let i = 0; i < rawCPJComments.length; i++) {
        const badge = rawCPJComments[i].badge;
        const comment = rawCPJComments[i].comments;
        const date = rawCPJComments[i].dateTime;
        const dept = rawCPJComments[i].department;
        const name = rawCPJComments[i].username;
        const sequence = rawCPJComments[i].xrefSeq;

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

    comments.sort(sortFunction)

    function sortFunction(a, b) {
        if (a[1] === b[1]) {
            return 0
        }
        else {
            return (a[1] < b[1] ? -1 : 1)
        }
    }

    //parse weldProcs into table array
    const weldProcs = [];
    for (let i = 0; i < ersWeldProcedures.length; i++) {
        const sel = ersWeldProcedures[i].wp_selected;
        const techSheet = ersWeldProcedures[i].wp_tech_sht;
        const rev = ersWeldProcedures[i].wp_revision;
        const elect = ersWeldProcedures[i].wp_consum;
        const proc = ersWeldProcedures[i].wp_proc;
        const pos1 = ersWeldProcedures[i].wp_pos1;
        const pos2 = ersWeldProcedures[i].wp_pos2;
        const pos3 = ersWeldProcedures[i].wp_pos3;
        const pos4 = ersWeldProcedures[i].wp_pos4;
        const pos5 = ersWeldProcedures[i].wp_pos5;
        const pos6 = ersWeldProcedures[i].wp_pos6;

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
    //parse signatures
    const signatures = []
    debugger
    for (let i = 0; i < cpjSignatures.length; i++) {
        const rawSignatures = cpjSignatures[i].signature
        const oqes = cpjSignatures[i].oqes

        //const adminSignType = rawSignatures[i].adminSignType
        const sigBadge = rawSignatures.badge
        //const changeNumber = rawSignatures[i].changeNumber
        const comments = rawSignatures.comments
        //const correctiveSignerBadge = rawSignatures[i].correctiveSignerBadge
        //const correctiveSignerId = rawSignatures[i].correctiveSignerId
        const dateTime = rawSignatures.dateTime
        //const id = rawSignatures[i].id
        const kicked = rawSignatures.kicked
        const modifiedTime = rawSignatures.modifiedTime
        //const pending = rawSignatures[i].pending
        const routingType = rawSignatures.routingType
        const signType = rawSignatures.signType
        //const subRoute = rawSignatures[i].subRoute
        const username = rawSignatures.username
        //const xrefId = rawSignatures[i].xrefId
        //const xrefSeq = rawSignatures[i].xrefSeq

        const newLine = [routingType, signType, kicked, comments, username, sigBadge, dateTime, modifiedTime]
        signatures.push(newLine)

        const totalOQEs = []
        if (oqes.length > 0) {
            const OQELabel = [{ content: "OQE:", styles: { halign: 'right' } }]
            totalOQEs.push(OQELabel)
            if (oqes.length > 1) {
                for (let k = 1; k < Math.ceil(oqes.length / 2); k++) {
                    const oqeLine = [""]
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
                    colSpan: 3
                })
                if (j !== 0 && j % 2 !== 0) {
                    line++
                }
            }
            for (let k = 0; k < totalOQEs.length; k++) {
                const newLine = totalOQEs[k]
                signatures.push(newLine)
            }
        }


    }

    // parse routings 
    const routings = []
    const rawRoutings = cpjGatherAllData.routingsSummary
    for (let i = 0; i < rawRoutings.length; i++) {
        const activated = rawRoutings[i].activated;
        const creationDate = rawRoutings[i].creationDate;
        const currentRouting = rawRoutings[i].currentRouting;
        const details = rawRoutings[i].details;
        const displayOrder = rawRoutings[i].displayOrder;
        const hull = rawRoutings[i].hull;
        const processType = rawRoutings[i].processType
        const routingType = rawRoutings[i].routingType
        const status = rawRoutings[i].status
        const xrefId = rawRoutings[i].xrefId
        const xrefSeq = rawRoutings[i].xrefSeq

        const newLine = [
            routingType,
            status,
            currentRouting
        ];
        routings.push(newLine);
    }


    //test xref 9BP5G

    //document constants
    let doc = new jsPDF("portrait");
    const leftMargin = 5;
    const lineHeight = 10;
    const docWidth = doc.internal.pageSize.getWidth();
    const docHeight = doc.internal.pageSize.getHeight();
    const tab = "    ";

    //document body

    //EB Message
    doc.setFontSize(18);
    doc.setFont("Helvetica");
    doc.text(
        "GENERAL DYNAMICS ELECTRIC BOAT DIVISION",
        docWidth / 2,
        lineHeight * 2,
        "center"
    );
    doc.text(
        "SWSS/ERS XREF OBJECTIVE QUALITY EVIDENCE REPORT",
        docWidth / 2,
        lineHeight * 3,
        "center"
    );
    debugger
    /*doc.setLineWidth(docWidth - (leftMargin * 2))
    let splitLine = doc.splitTextToSize("This is a Test String for figuring out how the jspdf api functions work in relation to setting up the pdf document for pplcpj and im going to keep rambling on till I can figure out what each of these functions do and how I can manipulate them into doing what I need them to do.", docWidth / 2)
    doc.text(splitLine, 0, lineHeight * 10)*/

    //General Info
    doc.autoTable({
        startY: lineHeight * 4,
        head: [[{
            content: "INFORMATION",
            colSpan: 4
        },]],
        body: [
            [
                "XREF:  " + xref,
                "SEQ:  " + sequence,
                "HULL: " + hull,
                "DRAWING: " + drawing,
            ],
            [
                "JOINT: " + jointNum,
                "JOINT REV: " + jointRev,
                "JTDSN: " + jointDesignation,
                "JOINT TYPE: " + jointType,
            ],
            [
                "JOINT MIC LEVEL:" + jointMICLevel,
                "DSS SOC: " + dsssoc,
                "SS: " + subSafe,
                "LEAD TRADE: " + leadTrade,
            ],
            [
                "ZONE: " + zone,
                "SYSTEM TYPE: " + systemType,
                "ORDER: " + order,
                "QTY: " + quantity,
            ],
            [
                "PART1#: " + part1,
                "PART2#: " + part2,
                "PART3#: " + part3,
                "PARENT PART: " + parentPart
            ],
            [
                "ER: " + er1,
                "ER2: " + er2,
                "ER3: " + er3,
                "ER4: " + er4
            ],
            [
                "LIA1: " + lia1,
                "LIA2: " + lia2,
                "LIA3: " + lia3,
                "LIA4: " + lia4,
            ],
            [
                "IC1: " + ic1,
                "IC2: " + ic2,
                "FR1: " + fr1,
                "FR2: " + fr2
            ],
            [
                "WELD SPEC: " + weldSpec,
                "SCID: " + secondaryId,
                "SCIDEXT: " + secondaryIdExt,
                "SHEET: " + sheet
            ],
            [
                "DET/DWG LIA1: " + detDwglia1,
                "GRIND FLUSH: " + grindFlush,
                "INTERMEDIATE: " + intermediate,
                "LOC: " + loc
            ],
            [
                "MAT TYPE 1: " + matType1,
                "MAT LVL 1: " + matLvl1,
                "MAT TYPE 2: " + matType2,
                "MAT LVL 2: " + matLvl2
            ],
            [
                "LEVEL: " + level,
                "L/T: " + lt,
                "MT DELAY: " + mtDelay,
                "NQCNON: " + nqcnon
            ],
            [
                "SAT: " + sat,
                "SAT DATE: " + satDate,
                "THK1/PIPESIZE: " + thk1PipeSize,
                "THK2/WALLDMT: " + thk2WallDmt
            ],
            [
                "SPCL ATTR 1: " + spclAttr1,
                "SPCL ATTR 2: " + spclAttr2,
                "SPCL ATTR 3: " + spclAttr3,
                "SPCL ATTR 4: " + spclAttr4,
            ],
            [
                "CPJ STATUS: " + cpjStatus,
                "NEXT JOB: " + nextJob
            ]
        ]
    });

    let nextTableY = doc.lastAutoTable.finalY + 10;
    //9bp6t - data with weld procedures
    /*doc.setFontSize(10)
    doc.setFont('Helvetica')
    doc.text("JSI REMARKS", docWidth / 2, doc.lastAutoTable.finalY + 10)*/
    //NDT INSP Notes

    doc.autoTable({
        startY: nextTableY,
        head: [[{
            content: "JSI REMARKS",
            colSpan: 2
        },]],
        body: [[jsiRemarks1], [jsiRemarks2], [jsiRemarks3]],
        margin: { left: docWidth / 2 }
    });
    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,
        head: [[{
            content: "ADDITIONAL REQUIREMENTS",
            colSpan: 2
        },]],
        body: [
            [additionalReq]],
        margin: { left: docWidth / 2 }
    });

    doc.autoTable({
        startY: nextTableY,
        head: [[{
            content: "NDT INSP NOTES",
            colSpan: 2
        },]],
        columnStyles: { 0: { halign: 'right', columnWidth: 25 } },
        body: [
            ["MT FINAL: ", mtfinal],
            ["MT ROOT: ", mtroot],
            ["PT FINAL: ", ptfinal],
            ["PT ROOT: ", ptroot],
            [" UT: ", ut],
            [" RT: ", rt],
            ["RT DEG:", rtDeg],
            ["VT FINAL: ", vtfinal],
            ["VT ROOT: ", vtroot],
            ["5X FINAL: ", fiveXfinal],
            ["5X ROOT: ", fiveXroot],
        ],
        margin: { right: docWidth / 2 }
    });

    doc.addPage("portrait");
    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    doc.autoTable({
        startY: lineHeight * 2,
        styles: { fontStyle: 'bold', halign: 'center', fontSize: 12 },

        body: [
            [
                {
                    content: "WELD PROCEDURES FOR XREF: " + xref,
                    colSpan: 3
                },
                "SEQ: " + sequence
            ],
            [
                "HULL: " + hull,
                "DRAWING: " + drawing,
                "REV: " + rev,
                "JOINT: " + jointNum
            ]
        ]
    });

    //Weld Procedures Tabel
    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,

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

    doc.addPage("portrait");
    //Routing Summary for given XREF
    //this info always lives on its own seperate page
    doc.autoTable({
        startY: lineHeight * 2,
        styles: { fontStyle: 'bold', halign: 'center', fontSize: 12 },

        body: [
            [
                {
                    content: "ROUTING SUMMARY FOR XREF: " + xref,
                    colSpan: 3
                },
                "SEQ: " + sequence
            ],
            [
                "HULL: " + hull,
                "DRAWING: " + drawing,
                "REV: " + rev,
                "JOINT: " + jointNum
            ]
        ]
    });

    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,

        head: [["ROUTING", "STATUS", "CURRENT ROUTING"]],
        body: routings
    });

    doc.addPage("portrait");
    //Routing Signatures for given XREF
    //get what page this is

    doc.autoTable({
        startY: lineHeight * 2,
        styles: { fontStyle: 'bold', halign: 'center', fontSize: 12 },

        body: [
            [
                {
                    content: "ROUTING SIGNATURES FOR XREF: " + xref,
                    colSpan: 3
                },
                "SEQ: " + sequence
            ],
            [
                "HULL: " + hull,
                "DRAWING: " + drawing,
                "REV: " + rev,
                "JOINT: " + jointNum
            ]
        ]
    });

    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,

        head: [["ROUTING", "ST", "STATUS", "COMMENTS", "USER", "BADGE", "DATE SIGNED", "MODIFIED"]],
        body: signatures
    });

    //Comments Tabel
    doc.addPage("portrait");

    doc.autoTable({
        startY: lineHeight * 2,
        styles: { fontStyle: 'bold', halign: 'center', fontSize: 12 },

        body: [
            [
                {
                    content: "COMMENTS FOR XREF: " + xref,
                    colSpan: 3
                }
            ],
            [
                "HULL: " + hull,
                "DRAWING: " + drawing,
                "REV: " + rev,
                "JOINT: " + jointNum
            ]
        ]
    });

    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,

        head: [["COMMENT", "SEQUENCE", "BADGE", "DATE", "DEPT", "NAME"]],
        body: comments
    });

    //after all the datat has been writen
    //add the page numbering at the top right
    const pageInfo = doc.internal.getCurrentPageInfo();
    const totalPages = pageInfo.pageNumber;
    const username = userInfo.givenname + " " + userInfo.surname
    const badgeNumber = userInfo.badge
    for (let i = 0; i < totalPages; i++) {
        doc.setPage(i + 1);
        doc.setFontSize(10);
        doc.setFont("Helvetica");
        doc.text(
            "Page " + (i + 1) + " of " + totalPages,
            docWidth - 30,
            lineHeight
        );
        doc.text("NAME: " + username + " BADGE NUMBER: " + badgeNumber, docWidth / 2, lineHeight, "center");
        doc.text(dateCreated + " " + timeCreated, leftMargin, lineHeight);
    }


    console.log("DATA URL NEW WINDOW")
    //document output
    //doc.save("testPDF" + '_' + dateCreated + '.pdf')
    doc.output("dataurlnewwindow", { filename: xref + "_report.pdf" });
};





export default GeneratePDF