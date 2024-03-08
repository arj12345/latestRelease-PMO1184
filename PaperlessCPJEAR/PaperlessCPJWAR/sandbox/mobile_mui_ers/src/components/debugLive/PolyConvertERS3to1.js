import { Typography, FormControlLabel, RadioGroup, Radio } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import axios from "axios";
import React, { useState } from "react";
import { EBDT_BASE } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";

const USER_XREF_ENTRY_KEY = "UXEK_FINALSIGN";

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

const PolyConvertERS3to1 = props => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [polyOrLeadRadioSelection, setPolyOrLeadRadioSelection] = React.useState("poly");
  const [convertTrueFalseFlag, setConvertTrueFalseFlag] = React.useState("false");
  // const [radioSelectionValue, setRadioSelectionValue] = React.useState("No");

  const testInstructions1 = "- Test Conversion of Routings Service (DXC)."
  const testInstructions2 = "- e.g. /rest/shielding/poly/convert  OR  /rest/shielding/lead/convert"
  const testInstructions3 = "- Type in XREF, select radio option for using poly or lead service"
  const testInstructions4 = "- Select radio option for what conversion flag to use."
  const testInstructions5 = "- false = convert to 1, true = convert to multiple ERS routings"


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handlePolyOrLeadRadioSelect = event => {
    setPolyOrLeadRadioSelection(event.target.value);
  };

  const handleConvertTrueFalseFlag = event => {
    setConvertTrueFalseFlag(event.target.value);
  };

  const handleClick = () => {
    const xrefInput = document.getElementById(USER_XREF_ENTRY_KEY).value.toUpperCase();

    convertXREFRoutings(xrefInput).then((res) => {
      notify(res.data.status.description, SUCCESS);
    }).catch((error) => {
      notify(error.toString(), ERROR);
    })
  };

  const convertXREFRoutings = async (xref) => {

    console.log(`Convert ${polyOrLeadRadioSelection} ${xref} with convert flag set to ${convertTrueFalseFlag}`)

    const convertFlag = convertTrueFalseFlag === "false" ? false : true;

    const payload = {
      xref: xref,
      revert: convertFlag
    };

    const response = await axios.post(`${EBDT_BASE}/rest/shielding/${polyOrLeadRadioSelection}/convert`, payload)

    return response;
  };

  return (
    <>
      <CustomButtonDebugLive text="Convert ERS Routings (DXC)" onClick={handleClickOpen} />

      <Dialog
        // fullScreen
        maxWidth="xl"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogContent>
          <Container
            maxWidth="md"
            style={{
              paddingTop: "10px",
              paddingBottom: "10px",
              marginTop: "5px",
              borderStyle: "solid"
            }}
          >
            <Grid container direction="column">

              <Grid item>
                <Typography variant="h6"> {testInstructions1}</Typography>
                <Typography variant="h6"> {testInstructions2}</Typography>
                <Typography variant="h6"> {testInstructions3}</Typography>
                <Typography variant="h6"> {testInstructions4}</Typography>
                <Typography variant="h6"> {testInstructions5}</Typography>
              </Grid>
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

              <RadioGroup
                row
                value={polyOrLeadRadioSelection}
                onChange={handlePolyOrLeadRadioSelect}
              >
                <FormControlLabel
                  value="poly"
                  labelPlacement="start"
                  control={<Radio color="primary" />}
                  label="poly"
                />
                <FormControlLabel
                  value="lead"
                  labelPlacement="start"
                  control={<Radio color="primary" />}
                  label="lead"
                />
              </RadioGroup>

              <RadioGroup
                row
                value={convertTrueFalseFlag}
                onChange={handleConvertTrueFalseFlag}
              >
                <FormControlLabel
                  value="false"
                  labelPlacement="start"
                  control={<Radio color="primary" />}
                  label="Convert to 1 ERS Routing"
                />
                <FormControlLabel
                  value="true"
                  labelPlacement="start"
                  control={<Radio color="primary" />}
                  label="Convert to Multiple ERS Routings"
                />
              </RadioGroup>


              <Grid item>
                <CustomButtonDebugLive text="Run Service" onClick={handleClick} />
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

export default PolyConvertERS3to1;
