import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useState } from "react";
import notify, {ERROR} from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE } from "../../Constants";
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

const PostKafkaEventTest = () => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const getKafkaBody = (xref, eventCode, user, cpjInfo) => {

    const payload = {
      id: "", //No Need to Set
      badge: "136911",  //Need to get from SSO or personInfo Service
      xref: xref, 
      event_category: "",  //No Need to Set
      event_code: eventCode,
      event_details: "", //No Need to Set
      foreman_code: "Foreman Code",  //From DXC CPJ info with details Service call on XREF
      supervisor_badge: "Need from DXC",  //From DXC CPJ info with details Service call on XREF
      lead_trade: "999", //From DXC CPJ info with details Service call on XREF
      ship: "123", //From DXC CPJ info with details Service call on XREF
      work_order: "WO123456", //From DXC CPJ info with details Service call on XREF
      item_designator_type: "A", //From DXC CPJ info with details Service call on XREF
      item_designator: "B", //From DXC CPJ info with details Service call on XREF
      creator: "",
      created: "",
    }

    return payload;
  }

  const postKafkaEvent = () => {

    const xref = document.getElementById(XREF).value;
    const eventCode = document.getElementById(KAFKA_EVENT_CODE).value;

    const url = "/Mobile_ERS/rest/postKafkaEvent";

    return axios
      .post(url, getKafkaBody(xref, eventCode, null, null), CREDS_LOCAL)
      .then(response => {
        console.log(response);
        if(response.data.success){
          notify(response.data.data);
        }
        else{  //200 Response but service failed somewhere.  Show detailed Failure Message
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
      <CustomButton text="Post Kafka Event Code" onClick={handleClickOpen} />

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
                <CustomButton text="SUBMIT" onClick={postKafkaEvent} />
              </Grid>
            </Grid>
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

export default PostKafkaEventTest;
