import { Typography } from "@material-ui/core";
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
import CustomButton from "../customShared/CustomButton";

const USER_XREF_ENTRY_KEY = "UXEK_FINALSIGN";
const CONVERTFLAG = "CONVERT_FLAG";

const convertXREFRoutings = async (xref, revertFlag) => {

  const payload = {
    xref: xref,
    revert: revertFlag
  };

  const response = await axios.post(`${EBDT_BASE}/rest/shielding/poly/convert`, payload)

  return response;

};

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

  const testInstructions1 = "- Test Conversion of Routings Service (DXC).  Input XREF and convert flag."
  const testInstructions2 = "- If Convert Flag is set to True then 3 ERS routings will be generated."
  const testInstructions3 = "- If Convert Flag is set to false then 1 ERS routing (MOBILE POLY) will be generated"

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClick = () => {

    const xrefInput = document.getElementById(USER_XREF_ENTRY_KEY).value.toUpperCase();
    const convertFlagInput = document.getElementById(CONVERTFLAG).value;

    convertXREFRoutings(xrefInput, convertFlagInput).then((res) => {
      notify(res.data.status.description, SUCCESS);
    }).catch((error) => {
      notify(error.toString(), ERROR);
    })
  };

  return (
    <>
      <CustomButton text="Convert Routings 3 to 1 and revert back to 3 (DXC)" onClick={handleClickOpen} />

      <Dialog
        fullScreen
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
                  id={CONVERTFLAG}
                  label="CONVERT"
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>
              <Grid item>
                <CustomButton text="Run Service" onClick={handleClick} />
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
