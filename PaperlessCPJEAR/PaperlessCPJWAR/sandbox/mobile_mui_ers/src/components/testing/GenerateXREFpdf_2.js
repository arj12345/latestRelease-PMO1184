import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React, { useState } from "react";
import CustomButton from "../customShared/CustomButton";
import axios from "axios";
import notify, { ERROR } from "../alerts/notifier";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { domainToASCII } from "url";

const USER_XREF_ENTRY_KEY = "UXEK_2";
const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

const cpjUser = "weblogic";
const cpjPWD = "welcome1";

const getCPJComments = (xref, setCommentsJSON, openPDFWhenReady) => {
  //const url = `/PPLSCPJ/rest/getComments/${xref}`;
  const url = `/PPLSCPJ/rest/gatherAllData/${xref}/04`;


  // const url = "http://ah886223eb:7001/PPLSCPJ/rest/addComment/INPUT";

  axios
    .get(url, {
      auth: {
        username: cpjUser,
        password: cpjPWD
      }
    })
    .then(response => {
      console.log("COMMENTS FROM CPJ");
      console.log(response.data);
      setCommentsJSON(response.data);

      console.log("CPJ Comments finished now generate PDF report.");

      openPDFWhenReady();
      // notify(JSON.stringify(response.data));
    })
    .catch(error => {
      console.log(error);
      notify(error.toString(), ERROR);
    });
};

const GenerateXREFpdf_2 = () => {
  const [jsonComments, setCommentsJSON] = React.useState(null);
  const [jsonERSData, setJsonERSData] = React.useState(null);

  const openPDFWhenReady = () => {
    if (jsonComments && jsonERSData) {
      openReportPDF();
    }
  }

  const openReportPDF = () => {
    //response is the raw json object. take the data out of that
    console.log(jsonERSData);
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
    // console.log(cpjcomments)


    const today = new Date();
    const dateCreated = today.toDateString();
    const timeCreated = today.toLocaleTimeString();

    //all of this will have to be done for each sequence

    //json parsing
    const data = jsonERSData.data;
    const info = data.Info;
    const rawComments = data.comments;
    const drawing = data.drawing;
    const hull = data.hull;
    const jointNum = data.jointNum;
    const mechJoint = data.mechJoint;
    const nextJob = data.nextJob;
    const rev = data.rev;
    //const routings = data.routings;
    const sequence = data.sequence;
    const rawWeldProcs = data.weldProcs;
    const xref = data.xref;

    //parse info
    const additionalReq = info.additionalReq;
    const dsssoc = info.dsssoc;
    const er1 = info.er1;
    const er2 = info.er2;
    const er3 = info.er3;
    const er4 = info.er4;
    const fillet = info.fillet;
    const fillet2 = info.fillet2;
    const fiveXfinal = info.fiveXfinal;
    const fiveXroot = info.fiveXroot;
    const fr1 = info.fr1;
    const fr2 = info.fr2;
    const grindFlush = info.grindFlush;
    const ic1 = info.ic1;
    const ic2 = info.ic2;
    const jointDesignation = info.jointDesignation;
    const jsiRemarks1 = info.jsiRemarks1;
    const jsiRemarks2 = info.jsiRemarks2;
    const jsiRemarks3 = info.jsiRemarks3;
    const leadTrade = info.leadTrade;
    const loc = info.loc;
    const mtdelay = info.mtdelay;
    const mtfinal = info.mtfinal;
    const mtroot = info.mtroot;
    const nqcnon = info.nqcnon;
    const order = info.order;
    const parentPart = info.parentPart;
    const part1 = info.part1;
    const part2 = info.part2;
    const part3 = info.part3;
    const ptfinal = info.ptfinal;
    const ptroot = info.ptroot;
    const quantity = info.quantity;
    const rt = info.rt;
    const secondaryId = info.secondaryId;
    const secondaryIdExt = info.secondaryIdExt;
    const sheet = info.sheet;
    const subSafe = info.subSafe;
    const systemType = info.systemType;
    const ut = info.ut;
    const vtfinal = info.vtfinal;
    const vtroot = info.vtroot;
    const weldSpec = info.weldSpec;
    const infoXref = info.xref;
    const zone = info.zone;

    //parse comments into table array
    const comments = [];
    for (let i = 0; i < rawComments.length; i++) {
      const badge = rawComments[i].badge;
      const comment = rawComments[i].comment;
      const date = rawComments[i].date;
      const dept = rawComments[i].dept;
      const name = rawComments[i].name;
      const sequence = rawComments[i].sequence;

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
    const rawCPJComments = jsonComments.data.comments
    debugger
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
    for (let i = 0; i < rawWeldProcs.length; i++) {
      const sel = rawWeldProcs[i].wp_selected;
      const techSheet = rawWeldProcs[i].wp_tech_sht;
      const rev = rawWeldProcs[i].wp_revision;
      const elect = rawWeldProcs[i].wp_consum;
      const proc = rawWeldProcs[i].wp_proc;
      const pos1 = rawWeldProcs[i].wp_pos1;
      const pos2 = rawWeldProcs[i].wp_pos2;
      const pos3 = rawWeldProcs[i].wp_pos3;
      const pos4 = rawWeldProcs[i].wp_pos4;
      const pos5 = rawWeldProcs[i].wp_pos5;
      const pos6 = rawWeldProcs[i].wp_pos6;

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
    const rawSignatures = jsonComments.data.signatures
    for (let i = 0; i < rawSignatures.length; i++) {
      const adminSignType = rawSignatures[i].adminSignType
      const badge = rawSignatures[i].badge
      const changeNumber = rawSignatures[i].changeNumber
      const comments = rawSignatures[i].comments
      const correctiveSignerBadge = rawSignatures[i].correctiveSignerBadge
      const correctiveSignerId = rawSignatures[i].correctiveSignerId
      const dateTime = rawSignatures[i].dateTime
      const id = rawSignatures[i].id
      const kicked = rawSignatures[i].kicked
      const modifiedTime = rawSignatures[i].modifiedTime
      const pending = rawSignatures[i].pending
      const routingType = rawSignatures[i].routingType
      const signType = rawSignatures[i].signType
      const subRoute = rawSignatures[i].subRoute
      const username = rawSignatures[i].username
      const xrefId = rawSignatures[i].xrefId
      const xrefSeq = rawSignatures[i].xrefSeq

      const newLine = [routingType, signType, "", comments, username, dateTime, modifiedTime]
      signatures.push(newLine)
    }

    // parse routings 
    const routings = []
    const rawRoutings = jsonComments.data.routingsSummary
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

    /*doc.setLineWidth(docWidth - (leftMargin * 2))
    let splitLine = doc.splitTextToSize("This is a Test String for figuring out how the jspdf api functions work in relation to setting up the pdf document for pplcpj and im going to keep rambling on till I can figure out what each of these functions do and how I can manipulate them into doing what I need them to do.", docWidth / 2)
    doc.text(splitLine, 0, lineHeight * 10)*/

    //General Info
    doc.autoTable({
      startY: lineHeight * 4,
      body: [
        [
          "NOT RETIRED",
          "XREF:  " + xref,
          "SEQ:  " + sequence,
          "THIS RECORD IS SOLD"
        ],
        [
          "HULL: " + hull,
          "DRAWING: " + drawing,
          "REV: " + rev,
          "JOINT: " + jointNum,
          "JTDSN: " + jointDesignation
        ],
        [
          "FILLET: " + fillet,
          fillet2,
          "SYSTEM TYPE: " + systemType,
          "NDT VALUES: ",
          "DSS SOC: " + dsssoc,
          "SS: " + subSafe
        ],
        [
          "ORDER: " + order,
          "LT: " + leadTrade,
          "QTY: " + quantity,
          "KEY EVENT: ",
          "RESILIENT: "
        ],
        ["PART#: " + part1, part2, "CUT CHIT: "],
        ["ER: " + er1, "ER2: " + er2, "ER3: " + er3, "ER4: " + er4],
        [
          "IC1: " + ic1,
          "IC2: " + ic2,
          "APPL 1: ",
          "APPL 2: ",
          "GRIND FLUSH: " + grindFlush
        ],
        ["REMARKS: ", "WLD SPC: " + weldSpec, "SCID: " + secondaryId]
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
      body: [["JSI REMARKS"], [jsiRemarks1], [jsiRemarks2], [jsiRemarks3]],
      margin: { left: docWidth / 2 }
    });
    doc.autoTable({
      startY: doc.lastAutoTable.finalY + 10,
      body: [["ADDITIONAL REQUIREMENTS"]],
      margin: { left: docWidth / 2 }
    });

    doc.autoTable({
      startY: nextTableY,
      body: [
        ["NDT INSP NOTES"],
        ["MTF: " + mtfinal],
        ["MTR: " + mtroot],
        ["PTF: " + ptfinal],
        ["PTR: " + ptroot],
        [" UT: " + ut],
        [" RT: " + rt],
        ["VTF: " + vtfinal],
        ["VTR: " + vtroot],
        [" 5X: " + fiveXfinal]
      ],
      margin: { right: docWidth / 2 }
    });

    //Weld Procedures Tabel
    doc.setFontSize(10);
    doc.setFont("Helvetica");
    doc.text("WELD PROCEDURES", 15, doc.lastAutoTable.finalY + 10);
    doc.autoTable({
      startY: doc.lastAutoTable.finalY + 15,

      head: [
        [
          "SEL",
          "TECH SHEET",
          "REV",
          "ELECT",
          "PROC",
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
    //this info always lives on its own seperate page
    doc.autoTable({
      startY: lineHeight * 2,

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

      head: [["ROUTING", "ST", "STATUS", "COMMENTS", "USER", "DATE SIGNED", "MODIFIED"]],
      body: signatures
    });

    //Comments Tabel
    doc.addPage("portrait");

    doc.autoTable({
      startY: lineHeight * 2,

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

    doc.setFontSize(10);
    doc.setFont("Helvetica");
    doc.text("Comments", 15, doc.lastAutoTable.finalY + 10);
    doc.autoTable({
      startY: doc.lastAutoTable.finalY + 15,

      head: [["COMMENT", "SEQUENCE", "BADGE", "DATE", "DEPT", "NAME"]],
      body: comments
    });

    //after all the datat has been writen
    //add the page numbering at the top right
    const pageInfo = doc.internal.getCurrentPageInfo();
    const totalPages = pageInfo.pageNumber;
    for (let i = 0; i < totalPages; i++) {
      doc.setPage(i + 1);
      doc.setFontSize(10);
      doc.setFont("Helvetica");
      doc.text(
        "Page " + (i + 1) + " of " + totalPages,
        docWidth - 30,
        lineHeight
      );
      doc.text(dateCreated + " " + timeCreated, leftMargin, lineHeight);
    }


    console.log("DATA URL NEW WINDOW")
    //document output
    //doc.save("testPDF" + '_' + dateCreated + '.pdf')
    doc.output("dataurlnewwindow");
  };

  const getXREFInformation = (xref, setJsonERSData, setCommentsJSON, openPDFWhenReady) => {
    const url = "/rest/ersso/" + xref;

    axios
      .get(url, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(response => {
        // notify(JSON.stringify(response.data));

        console.log(response.data);
        // alert(JSON.stringify(response.data));

        setJsonERSData(response);

        getCPJComments(xref.toUpperCase(), setCommentsJSON, openPDFWhenReady);
      })
      .catch(error => {
        console.log(error);
        notify(error.toString(), ERROR);
      });
  };

  const handleClickOpen = () => {
    const xrefInput = document.getElementById(USER_XREF_ENTRY_KEY).value;

    // alert(xrefInput);

    getXREFInformation(xrefInput, setJsonERSData, setCommentsJSON, openPDFWhenReady);
  };

  return (
    <>
      <Container
        maxWidth="sm"
        style={{
          paddingTop: "10px",
          paddingBottom: "10px",
          marginTop: "5px",
          borderStyle: "solid"
        }}
      >
        <TextField
          autoFocus
          variant="outlined"
          margin="dense"
          id={USER_XREF_ENTRY_KEY}
          label="XREF for PDF 9bp6t "
          // fullWidth
          inputProps={{ maxLength: 200 }}
        // onKeyDown={handleClickOpen}
        />
        <CustomButton text="Generate PDF 2" onClick={handleClickOpen} />
      </Container>
    </>
  );
};

export default GenerateXREFpdf_2;
