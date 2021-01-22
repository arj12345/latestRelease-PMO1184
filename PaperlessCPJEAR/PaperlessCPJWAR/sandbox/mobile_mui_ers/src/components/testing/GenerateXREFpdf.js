import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React from "react";
import CustomButton from "../customShared/CustomButton";
import axios from "axios";
import notify, { ERROR } from "../alerts/notifier";
import jsPDF from 'jspdf';
import autoTable from "jspdf-autotable";

const USER_XREF_ENTRY_KEY = "UXEK";
const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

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
    //Info
    doc.text("NOT RETIRED", leftMargin, lineHeight * 4)
    doc.text("XREF:  " + xref, docWidth * .25, lineHeight * 4)
    doc.text("SEQ:  " + sequence, docWidth * .5, lineHeight * 4)
    doc.text("THIS RECORD IS SOLD", leftMargin, lineHeight * 4, 'right')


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
