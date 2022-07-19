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
import { EBDT_BASE, CREDS_ERS } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";

const USER_MIC = "USER_MIC";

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

const GetMakeFromMaterialUsingMIC = props => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);

  const testInstructions1 = "- Requirement 7: Get makefrom and material name"
  const testInstructions2 = "- GET request -> /rest/cpj/md/{mic}"
  const testInstructions3 = "- There is no input payload but requires MIC.  e.g. PROD = INE10165-303G or IN19031-301G"

//   For MIC Number to get Make From:
// MIC INE10165-303G
// Should result in Make From = 218068622

// For MIC Number to get Make From:
// MIC IN19031-301G
// Should result in Make From = 217005824



  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };


  const handleClick = () => {
    const micInput = document.getElementById(USER_MIC).value.toUpperCase();

    runService(micInput).then((response) => {

      console.table(response.data.materialnamedata)
      notify(JSON.stringify(response.data));
      // notify(res.data.status.description, SUCCESS);
    }).catch((error) => {
      notify(error.toString(), ERROR);
    })
  };

  const runService = async (mic) => {

    const response = await axios.get(`${EBDT_BASE}/rest/cpj/md/${mic}`)

    return response;
  };

  return (
    <>
      <CustomButtonDebugLive text="MF and Material using MIC" onClick={handleClickOpen} />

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
              </Grid>
              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={USER_MIC}
                  label="MIC"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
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

export default GetMakeFromMaterialUsingMIC;
