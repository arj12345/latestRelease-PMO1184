import { CircularProgress } from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import axios from "axios";
import React, { useState } from "react";
import ERSAlerts from "../components/alerts/ERSAlerts";
import notify, { ERROR } from "../components/alerts/notifier";
import CustomButton from "../components/customShared/CustomButton";
import { useHistory } from "react-router-dom";
import { EBDT_BASE } from "../Constants";
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import Toolbar from '@material-ui/core/Toolbar';

const theme = createMuiTheme({});

theme.overrides = {
  MuiOutlinedInput: {
    root: {
      "&$focused $notchedOutline": {
        borderColor: "#3498db",
        borderWidth: 1
      }
    }
  },
  MuiInputLabel: {
    root: {
      "&$focused": {
        color: "#3498db !important"
      }
    }
  }
};

const useStyles = makeStyles(theme => ({
  buttonColor: {
    color: "#3498db !important"
  },
  root: {
    "& .MuiTextField-root": {
      margin: theme.spacing(1),
      width: 200
    }
  },
  flexEnd:{
    justifyContent: 'flex-end',
    padding: 0
  },
}));

const JointAndHullSearchExpanded = ({ handleSubmit }) => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const history = useHistory();


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };


  const handleCustomServiceCall = event => {
    //Event keyCode 13 is for Keyboard ENTER key
    if (event.keyCode === 13) {
      handleSearch();
    }
  };

  const validateJointAndHullWildcard = (joint, hull) => {
    let charsBeforeAsterisk = 0;
    let noOfAsterisks = 0;
    let hullContainsAsterisk = false;

    const jointChars = joint.split("");
    const hullChars = hull.split("");

    let i
    let j

    for (i of jointChars){
      console.log(i)
      if(i === "*"){
        noOfAsterisks++
      }
      else if (i !== "*" && noOfAsterisks === 0){
        charsBeforeAsterisk++
      }
    }

    for (j of hullChars){
      if(j === "*"){
        hullContainsAsterisk = true
      }
    }

    console.log("NUMBER OF *")
    console.log(noOfAsterisks)
    console.log("CHARS BEFORE *")
    console.log(charsBeforeAsterisk)

    if(hullContainsAsterisk){
      notify("Wildcard (*) searches are not supported for the 'Hull Number' entry.", ERROR);
      return false
    }
    else if(noOfAsterisks>1){
      notify("Only one '*' can be used for a wildcard search.", ERROR);
      return false
    }
    else if(noOfAsterisks===1 && jointChars[jointChars.length-1] != "*"){
      notify("When performing a wildcard search, the '*' must be the last character.", ERROR);
      return false
    }
    else if(noOfAsterisks===1 && charsBeforeAsterisk<2){
      notify("At least two characters must be entered before '*' for a wildcard search.", ERROR);
      return false
    }
    else{
      return true
    }
  }

  const handleSearch = () => {

    //https://ebdtw-dev.ebnet.gdeb.com/rest/ersso/search?hull=231&joint=B77001 PLY

    let joint = document.getElementById("jointEntry").value;
    let hull = document.getElementById("hullEntry").value;

    //Trim any potential fat fingered whitespace chars.
    joint = joint ? joint.trim() : "";
    hull = hull ? hull.trim() : "";

    if (joint === "" || hull === "") {
      notify("Joint Number and Hull Number are both required.", ERROR);

    } else {
      let isInputValid = false;
      isInputValid = validateJointAndHullWildcard(joint, hull)

      if(isInputValid){
        history.push("/Mobile_ERS/?joint=" + joint + "&hull=" + hull);
      }
    }
  };

  return (
    <>
    <MuiThemeProvider theme={theme}>
      <CustomButton text="Joint & Hull Search Expanded" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          // fullScreen
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">... Loading</DialogTitle>
          <DialogContent>
            <CircularProgress color="primary" />
          </DialogContent>
        </Dialog>
      ) : (
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Find XREFs by Joint and Hull
          </DialogTitle>
          <DialogContent className={classes.root}>
            <TextField
              autoFocus
              variant="outlined"
              id="jointEntry"
              label="Joint Number"
              inputProps={{ maxLength: 20 }}
              onKeyDown={handleCustomServiceCall}
            />

            <TextField
              autoFocus
              variant="outlined"
              id="hullEntry"
              label="Hull Number"
              inputProps={{ maxLength: 3 }}
              onKeyDown={handleCustomServiceCall}
            />
            <Toolbar classes={{root: classes.flexEnd}}>
            <Button
              onClick={handleClose}
              classes={{ root: classes.buttonColor }}
            >
              Cancel
            </Button>
            
            <CustomButton text="Search" onClick={handleSearch} />
            </Toolbar>
          </DialogContent>
          {/* <DialogActions>
            
          </DialogActions> */}
        </Dialog>
      )}

      <ERSAlerts />
      </MuiThemeProvider>
    </>
  );
};

export default JointAndHullSearchExpanded;
