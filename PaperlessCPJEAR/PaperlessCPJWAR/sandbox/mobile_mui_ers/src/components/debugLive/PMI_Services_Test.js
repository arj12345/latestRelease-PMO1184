import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useState } from "react";
import notify, { ERROR } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_CONFIG } from "../../Constants";
import axios from "axios";


const XREF = "XREF";
const KAFKA_EVENT_CODE = "KAFKA_EVENT_CODE";

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    "&$cssFocused $notchedOutline": {
      borderColor: "#3498db !important"
    }
  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: "1px"
  },
  cssLabel: {
    "&$cssFocused": { color: "#3498db !important" }
  },
  buttonColor: {
    color: "#3498db !important"
  }
}));


// https://pmi-searchlight-dev.ipde.gdeb.com:7111/searchlight/swagger/api/index.html
//Get View Image Service
// 1. View Name
// 2. Owning ID
// 3. Owning Rev

// Example 1
//07 - DETAIL (02)
//DISCL000835
//C

//Example 2
// 012 - A47 PLAN VIEW (013)
// DISCL022999
// A
const PMI_Services_Test = () => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [imageData, setImageData] = useState();

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const getBody = (xref, eventCode, user, cpjInfo) => {

    const payload = {
      // id: null, //No Need to Set  Raw
      badge: "136911",  //Need to get from SSO or personInfo Service //8 char max
      xref: xref, // 16 char max
      sequence: "01",  //8 char max
      // event_category: null,  //No Need to Set  //16 char max
      event_code: eventCode,     //128 char max
      event_details: "TEST", //No Need to Set   //255 char max
      foreman_code: "123",  //From DXC CPJ info with details Service call on XREF  //16 char max
      department: "604",   //8 char max
      supervisor_badge: "654321",  //From DXC CPJ info with details Service call on XREF  //8 char max
      lead_trade: "999", //From DXC CPJ info with details Service call on XREF  // 8 char max
      ship: "777", //From DXC CPJ info with details Service call on XREF   // 4 char max
      work_order: "WO123456", //From DXC CPJ info with details Service call on XREF  //16 char max
      item_designator_type: "JOINT_NUMBER", //From DXC CPJ info with details Service call on XREF   //16 char max, has to be JOINT_NUMBER or BAY_NUMBER
      item_designator: "Y", //From DXC CPJ info with details Service call on XREF   //16 char max
      // creator: "",   //20 char max
      // created: null,  //TimeStamp
    }

    return payload;
  }

  const postKafkaEvent = () => {

    const xref = document.getElementById(XREF).value;
    const eventCode = document.getElementById(KAFKA_EVENT_CODE).value;

    const url = "https://pmi-searchlight-dev.ipde.gdeb.com:7111/searchlight/api/v1/view/012%20-%20A47%20PLAN%20VIEW%20%28013%29/DISCL022999/A/image";

    // const url = "https://pmi-searchlight-dev.ipde.gdeb.com:7111/searchlight/api/v1/view/joint?xref=54121";

    return axios
      // .post(url, getBody(xref, eventCode, null, null), CREDS_LOCAL)
      .get(url, PMI_CONFIG)
      .then(response => {
        
        console.log(response);
        if (response.status === 200) {

          var encoder = new JPEGEncoder(9);
var jpgFile = encoder.encode(response.data, 9);
// var jpgFile = encoder.encode(rawImage, 9);
// document.getElementById("myimage").src = jpgFile;

// document.getElementById("ItemPreview").src = "data:image/png;base64," + yourByteArrayAsBase64;
document.getElementById("ItemPreview").src = "data:image/png;base64," + response.data;

          // notify(response.data);
          setImageData(response.data);
          // <Paper variant="outlined">
          //   <img src={response.data} />
          // </Paper>
        }
        else {  //200 Response but service failed somewhere.  Show detailed Failure Message
          notify(response.data.message, ERROR);
        }
      })
      .catch(e => {
        console.log(e);
        notify(e.toString(), ERROR)
      });


  };

  return (
    <>
      <CustomButtonDebugLive text="PMI Test" onClick={handleClickOpen} />

      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          Post Kafka Event Code
          </DialogTitle>
        <DialogContent>
          <Container
            maxWidth="lg"
            style={{
              paddingTop: "10px",
              paddingBottom: "10px",
              marginTop: "5px",
              borderStyle: "solid"
            }}
          >
            <Grid container direction="column">

              <TextField
                autoFocus
                // multiline
                // rows={7}
                // fullwidth
                variant="outlined"
                margin="dense"
                id={XREF}
                label="XREF"
              />

              <TextField
                autoFocus
                // multiline
                // rows={7}
                // fullwidth
                variant="outlined"
                margin="dense"
                id={KAFKA_EVENT_CODE}
                label="EVENT CODE"
              />
              <Grid item>
                <CustomButtonDebugLive text="SUBMIT" onClick={postKafkaEvent} />
              </Grid>
            </Grid>
            <Paper variant="outlined">
              {/* <img src={imageData} /> */}
              <img id="ItemPreview" src=""></img>
              {/* <img src="" id="myimage" /> */}
            </Paper>
          </Container>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            classes={{ root: classes.buttonColor }}
          >
            Cancel
            </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PMI_Services_Test;
