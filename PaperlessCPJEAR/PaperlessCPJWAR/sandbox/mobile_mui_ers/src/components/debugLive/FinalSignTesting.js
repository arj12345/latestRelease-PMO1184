import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useState } from "react";
import notify, { ERROR, SUCCESS, INFORMATION } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import CPJFinalSignoff from "../sign/finalSignOffERS/P2/CPJFinalSignoff";
import CustomCPJDropDrown from "../customShared/CustomCPJDropDrown";

const USER_XREF_ENTRY_KEY = "UXEK_FINALSIGN";
const USER_SEQ_ENTRY_KEY = "UXEK_SEQ";
const USER_COMMENT_KEY = "UXEK_COMMENT";

const processTypes = "P1, P2";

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

const FinalSignTesting = props => {
  const classes = useStyles();
  const [checked, setChecked] = React.useState(false);
  const [disableTF, setDisableTF] = React.useState(true);
  const [enterPlugSerial, setEnterPlugSerial] = React.useState(false);
  const [radioSelectionValue, setRadioSelectionValue] = React.useState("NO");
  const [radioSelectionValue2, setRadioSelectionValue2] = React.useState("NO");
  const [disableRadioTF, setDisableRadioTF] = React.useState(true);

  const [open, setOpen] = useState(false);

  const [loadingAction, setLoadingAction] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleFinalSignoff = () => {

    // setSignType(document.getElementById("SIGN_TYPE").value.toUpperCase());

    const signType = document.getElementById("SIGN_TYPE").value.toUpperCase()
    const processType = document.getElementById("PROCESS_TYPE").value.toUpperCase()
    const routingID = document.getElementById("ROUTING_ID").value.toUpperCase()

    const xrefInput = document.getElementById(USER_XREF_ENTRY_KEY).value;
    const sequenceInput = document.getElementById(USER_SEQ_ENTRY_KEY).value;
    const commentInput = document.getElementById(USER_COMMENT_KEY).value;
    // notify(`${xrefInput} - ${signTypeInput} - ${commentInput}`)

    const finalERSSignOff = new CPJFinalSignoff(xrefInput, sequenceInput, signType, commentInput, true, routingID, processType, null);
    finalERSSignOff.sign().then((response) => {
      // notify("ERS Final Signoff Completed");
      notify("ERS Final Signoff Completed - " + response.data.description, SUCCESS);
    }).catch(error => {
      console.log("Final P2 Signoff to ERS Failed.")
      notify(error.toString(), ERROR);
    })


  };

  const handleCheckBox = event => {
    setChecked(event.target.checked);
    // alert(event.target.checked);  //Check box true or false
    setEnterPlugSerial(!enterPlugSerial);
  };

  const handleCheckBoxDisableTextField = event => {
    setDisableTF(!event.target.checked);
  };

  const handleRadioSelection = event => {
    setRadioSelectionValue(event.target.value);
  };

  const handleTFDisableRadioSelection = event => {
    setRadioSelectionValue2(event.target.value);

    if (event.target.value === "YES") {
      setDisableRadioTF(false);
    } else {
      setDisableRadioTF(true);
    }
  };

  return (
    <>
      <CustomButtonDebugLive text="ERS Sign Off" toolTipText="ERS Sign Off (Sign, Partial, Kick)" onClick={handleClickOpen} />

      <Dialog
        // fullScreen
        maxWidth="xl"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          Test ERS Signoff (Sign, Partial, Kick)
          </DialogTitle>
        <DialogContent>
          <Container
            maxWidth="sm"
            style={{
              paddingTop: "10px",
              paddingBottom: "10px",
              marginTop: "5px",
              borderStyle: "solid"
            }}
          >
            <Grid container direction="column">


              <CustomCPJDropDrown
                id={"PROCESS_TYPE"}
                title={"Process Type"}
                dropdownList={processTypes}
                maxNumberCharacters="10" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
              />

              <CustomCPJDropDrown
                id={"SIGN_TYPE"}
                title={"Sign Type"}
                dropdownList={"Sign, Partial,Kick"}
                maxNumberCharacters="10" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
              />

              <CustomCPJDropDrown
                id={"ROUTING_ID"}
                title={"Mobile Routing"}
                dropdownList={"REFIT, FIT, TACK, WELD INT OR FINAL, FINAL NDT, FINAL LAYER VT, FINAL PT MT INSP, RECORDS REVIEW"}
                maxNumberCharacters="10" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
              />


              {/* export const P1_REFIT = "REFIT";
export const P1_FIT = "FIT";
export const P1_CONSUMABLE_INSERT = "CONSUMABLE INSERT";
export const P1_PRETACK = "PRE-TACK INSP";
export const P1_GRADE_A = "GRADE A";
export const P1_TACK = "TACK";
export const P1_POSTTACK = "POST TACK INSP";
export const P1_BUDDYCHECK = "BUDDY CHECK";
export const P1_WELDROOT = "WELD ROOT";
export const P1_ROOT_NDT = "ROOT NDT";  //Formerly ROOT 5X VT
export const P1_ROOT_KICK_CORRECTED = "ROOT KICK CORRECTED";  
export const P1_WELDINT_OR_FINAL = "WELD INT OR FINAL";
export const P1_INT_LAYER_INSPECTION = "INT LAYER INSPECTION";
export const P1_INT_KICK_CORRECTED = "INT KICK CORRECTED";
export const P1_FINAL_LAYER_VT = "FINAL LAYER VT";
export const P1_FVT_KICK_CORRECTED = "FVT KICK CORRECTED";
export const P1_RT_SHOOTER = "RT SHOOTER";  
export const P1_RT_VIEWER = "RT VIEWER";  
export const P1_RT_KICK_CORRECTED = "RT KICK CORRECTED";
export const P1_RT_KICK_5XVT = "RT KICK 5XVT";
export const P1_FINAL_PT_MT_INSP = "FINAL PT MT INSP";
export const P1_PT_MT_KICK_CORRECTED = "PT MT KICK CORRECTED";
export const P1_RECORDS_REVIEW = "RECORDS REVIEW";
export const P1_FILE_RT_FILM_PACKS = "FILE RT FILM PACKS"; */}

              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={USER_XREF_ENTRY_KEY}
                  label="XREF"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={USER_SEQ_ENTRY_KEY}
                  label="SEQUENCE"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>

              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={USER_COMMENT_KEY}
                  label="Comment with Sign"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <CustomButtonDebugLive text="ERS SIGNOFF" onClick={handleFinalSignoff} />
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

export default FinalSignTesting;
