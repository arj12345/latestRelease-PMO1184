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

const USER_HULL = "USER_HULL";
const USER_DYPN = "USER_DYPN";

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

const GetMakeFromeNounName = props => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);

  const testInstructions1 = "- Test Requirement 9: Get makefrom and noun name"
  const testInstructions2 = "- POST request -> /rest/cpj/mfnn/${hull}"
  const testInstructions3 = "- Requires Hull and DYPN.  e.g. PROD = 793 and H5223001-P107-3"


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClick = () => {
    const hullInput = document.getElementById(USER_HULL).value.toUpperCase();
    const dypnInput = document.getElementById(USER_DYPN).value.toUpperCase();

    getMakeFromAndNounName(hullInput, dypnInput).then((response) => {

      console.table(response.data.nounnamedata)
      notify(JSON.stringify(response.data));
      // notify(res.data.status.description, SUCCESS);
    }).catch((error) => {
      notify(error.toString(), ERROR);
    })
  };

  const getMakeFromAndNounName = async (hull, dypn) => {

    const payload = {
      dypn: dypn
    };

    // const response = await axios.post(`${EBDT_BASE}/rest/cpj/mfnn/${hull}`, payload, CREDS_ERS)
    const response = await axios.post(`${EBDT_BASE}/rest/cpj/mfnn/${hull}`, payload)

    return response;
  };

  return (
    <>
      <CustomButtonDebugLive text="Make From and Noun Name" onClick={handleClickOpen} />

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
                  id={USER_HULL}
                  label="HULL"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <TextField
                  autoFocus
                  variant="outlined"
                  margin="dense"
                  id={USER_DYPN}
                  label="DYPN"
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

export default GetMakeFromeNounName;
