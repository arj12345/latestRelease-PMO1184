import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React from "react";
import CustomButton from "../customShared/CustomButton";
import axios from "axios";
import notify, { ERROR } from "../alerts/notifier";

const USER_XREF_ENTRY_KEY = "UXEK";
const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

const cpjUser = "weblogic";
const cpjPWD = "welcome1";

const GenerateXREFpdf = () => {
  const openReportPDF = response => {
    // console.log(
    //   "Bunch of JSON data to be passed to PDF.  " + JSON.stringify(response)
    // );

    console.log("Now setup, generate and show PDF!");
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
        console.log(
          "Bunch of JSON data to be passed to PDF.  " +
            JSON.stringify(response.data)
        );

        alert(JSON.stringify(response.data));
        console.log("ERS get all Data completed now get CPJ information.");

        getCPJComments(xref);

        // notify(JSON.stringify(response.data.Info));
        // notify(JSON.stringify(response));

        // openReportPDF(response);
      })
      .catch(error => {
        console.log(error);
        notify(error.toString(), ERROR);
      });
  };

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
        console.log(response.data);
        alert(JSON.stringify(response.data));

        console.log("CPJ Comments finished now generate PDF report.");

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
          label="XREF for PDF"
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
