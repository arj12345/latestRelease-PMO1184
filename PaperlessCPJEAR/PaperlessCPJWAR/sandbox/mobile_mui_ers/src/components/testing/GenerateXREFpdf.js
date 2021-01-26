import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React from "react";
import CustomButton from "../customShared/CustomButton";
import axios from "axios";
import notify, { ERROR } from "../alerts/notifier";
import jsPDF from 'jspdf';
import autoTable from "jspdf-autotable";
import { domainToASCII } from "url";

const USER_XREF_ENTRY_KEY = "UXEK";
const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

const cpjUser = "weblogic";
const cpjPWD = "welcome1";

const getCPJComments = xref => {

  const url = `/PPLSCPJ/rest/getComments/${xref}`;

  // const url = "http://ah886223eb:7001/PPLSCPJ/rest/addComment/INPUT";


  axios
    .get(url, {
      auth: {
        username: cpjUser,
        password: cpjPWD
      }
    })
    .then(response => {
      console.log(response.data)
      notify(JSON.stringify(response.data));
    })
    .catch(error => {
      console.log(error);
      notify(error.toString(), ERROR);
    });
};



const GenerateXREFpdf = () => {
  const openReportPDF = response => {
    const jsonData = JSON.stringify(response)
    //response is the raw json object. take the data out of that
    console.log(response)
    //test xref 9BP5G 
    console.log(
      "Bunch of JSON data to be passed to PDF.  " + jsonData
    );

    console.log("Now setup, generate and show PDF!");

    const today = new Date
    const dateCreated = today.toDateString()
    const timeCreated = today.toLocaleTimeString()

    //all of this will have to be done for each sequence 

    //json parsing 
    const data = response.data
    const info = data.Info
    const comments = data.comments
    const drawing = data.drawing
    const hull = data.hull
    const jointNum = data.jointNum
    const mechJoint = data.mechJoint
    const nextJob = data.nextJob
    const rev = data.rev
    const routings = data.routings
    const sequence = data.sequence
    const weldProcs = data.weldProcs
    const xref = data.xref


    //test xref 9BP5G 

    //document constants
    let doc = new jsPDF('portrait')
    const leftMargin = 5
    const lineHeight = 10
    const docWidth = doc.internal.pageSize.getWidth()
    const docHeight = doc.internal.pageSize.getHeight()
    const tab = "    "

    //document body
    //Header
    doc.text("Date: " + dateCreated, leftMargin, lineHeight)

    //EB Message
    doc.text("GENERAL DYNAMICS ELECTRIC BOAT DIVISION", docWidth / 2, lineHeight * 2, 'center')
    doc.text("SWSS/ERS XREF OBJECTIVE QUALITY EVIDENCE REPORT", docWidth / 2, lineHeight * 3, 'center')

    /*doc.setLineWidth(docWidth - (leftMargin * 2))
    let splitLine = doc.splitTextToSize("This is a Test String for figuring out how the jspdf api functions work in relation to setting up the pdf document for pplcpj and im going to keep rambling on till I can figure out what each of these functions do and how I can manipulate them into doing what I need them to do.", docWidth / 2)
    doc.text(splitLine, 0, lineHeight * 10)*/

    //General Info
    doc.autoTable({
      startY: lineHeight * 4,
      body: [
        ["NOT RETIRED", "XREF:  " + xref, "SEQ:  " + sequence, "THIS RECORD IS SOLD", "", ""],
        ["HULL: " + hull, "DRAWING: " + drawing, "REV: " + rev, "JOINT: " + jointNum, "JTDSN: ", ""],
        ["FILLET: ", "00.000", "SYSTEM TYPE: ", "NDT VALUES: ", "DSS SOC: ", "SS: "],
        ["ORDER: ", "LT: ", "QTY: ", "KEY EVENT: ", "RESILIENT: ", ""],
        ["PART#: ", "H3514041A18-A", "CUT CHIT: "],
        ["ER: ", "ER2: ", "ER3: ", "ER4: "],
        ["IC1: ", "IC2: ", "APPL 1: ", "APPL 2: ", "GRIND FLUSH: "],
        ["REMARKS: ", "WLD SPC: ", "SCID: "]
      ],

    })
    //9bp6t - data with weld procedures

    //NDT INSP Notes
    doc.autoTable({
      startY: doc.lastAutoTable.finalY + 10,
      body: [
        ["NDT INSP NOTES"],
        ["MTF: "],
        ["MTR: "],
        ["PTF: "],
        ["PTR: "],
        [" UT: "],
        [" RT: "],
        ["VTF: "],
        ["VTR: "],
        [" 5X: "],
      ],
    })
    doc.text("JSI REMARKS", docWidth / 2, doc.lastAutoTable.finalY + 10)


    //Weld Procedures Tabel
    doc.autoTable({
      startY: doc.lastAutoTable.finalY + 10,

      head: [["SEL", "TECH", "SHEET", "REV", "ELECT", "PROC", "1", "2", "3", "4", "5", "6"]],
      body: [
        ["S", "Y10M41", "L", "100S", "GMAPL", "A"],
      ],

    })
    doc.addPage('portrait')
    //Routing Signatures for given XREF
    //this info always lives on its own seperate page

    doc.autoTable({
      startY: lineHeight,

      head: [["RECORD TYPE", "ST", "BADGE", "ES", "NAME", "DATE"]],
      body: [
        ["LEAD TRADE FIT-UP", "S", "223147", "ES", "SAMEJA", "2020-06-02"],
      ],

    })


    //document output
    //doc.save("testPDF" + '_' + dateCreated + '.pdf')
    doc.output('dataurlnewwindow');
  };

  const getXREFInformation = xref => {
    const url = "/rest/ersso/" + xref;

    axios
      .get(url, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(response => {
        notify(JSON.stringify(response.data));
        // notify(JSON.stringify(response.data.Info));
        // notify(JSON.stringify(response));

        openReportPDF(response);
      })
      .catch(error => {
        console.log(error);
        notify(error.toString(), ERROR);
      });
  };

  const handleClickOpen = () => {
    const xrefInput = document.getElementById(USER_XREF_ENTRY_KEY).value;

    // alert(xrefInput);

    getXREFInformation(xrefInput);

    getCPJComments(xrefInput);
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
          label="XREF for PDF 9BP5G "
          // fullWidth
          inputProps={{ maxLength: 200 }}
        // onKeyDown={handleClickOpen}
        />
        <CustomButton text="Generate PDF" onClick={handleClickOpen} />
      </Container>
    </>
  );
};

export default GenerateXREFpdf;
