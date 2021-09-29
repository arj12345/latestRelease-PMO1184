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
import JointHullERSListExpanded from "./JointHullERSListExpanded";
import { useHistory } from "react-router-dom";
import { EBDT_BASE } from "../Constants";
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";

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
  }
}));

const JointAndHullSearchExpanded = ({ handleSubmit }) => {
  const classes = useStyles();
  const [jointHullXREFs, setJointHullXREFs] = useState([]);
  const [open, setOpen] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const history = useHistory();
  const [notFound, setNotFound] = useState(false);

  // React.useEffect(() => {
  //   jointHullXREFs.length = 0
  // })

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    jointHullXREFs.length = 0;
    setNotFound(false);
  };

  const loadJointHullSearchService = webServiceURL => {
    //Clear out any loaded old records.
    // setJointHullXREFs([]);  // Doesn't seem to work for clearing out the array, use below technique instead.
    jointHullXREFs.length = 0;

    const jointHullServiceDXC = EBDT_BASE + webServiceURL;

    axios
      .get(jointHullServiceDXC)
      .then(response => {
        console.log("TESTING RESPONSE TO SERVICE HERE")
        console.log(response.data.result);

        const data = response.data.result;

        if (data) {

          //console.log(xrefsList)
          setJointHullXREFs([...jointHullXREFs, ...data]);
        } 
        else {
          setNotFound(true)
        }

        //const alertMessage = response.data.status.description;

        //notify(alertMessage);
      })
      .catch(function(error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const openXREFHandleSubmit = xref => {
    handleSubmit(xref);
    handleClose();
    history.push("/Mobile_ERS/?record=" + xref);
  };

  const handleCustomServiceCall = event => {
    //Event keyCode 13 is for Keyboard ENTER key
    if (event.keyCode === 13) {
      handleSearch();
    }
  };

  const validateJointWildcard = (joint) => {
    let charsBeforeAsterisk = 0;
    let noOfAsterisks = 0;

    const jointChars = joint.split("");

    let i

    for (i of jointChars){
      console.log(i)
      if(i === "*"){
        noOfAsterisks++
      }
      else if (i !== "*" && noOfAsterisks === 0){
        charsBeforeAsterisk++
      }
    }

    console.log("NUMBER OF *")
    console.log(noOfAsterisks)
    console.log("CHARS BEFORE *")
    console.log(charsBeforeAsterisk)

    if(noOfAsterisks>1){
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
      isInputValid = validateJointWildcard(joint)
      //const url = `/rest/cpj/xref/${hull}/${joint}`;
      if(isInputValid){
        const url = `/rest/ersso/search?hull=${hull}&joint=${joint}`;
        loadJointHullSearchService(url);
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
            <CustomButton text="Search" onClick={handleSearch} />

            <JointHullERSListExpanded
              jointHullXREFs={jointHullXREFs}
              openXREFHandleSubmit={openXREFHandleSubmit}
              notFound={notFound}
            />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleClose}
              classes={{ root: classes.buttonColor }}
            >
              Exit
            </Button>
          </DialogActions>
        </Dialog>
      )}

      <ERSAlerts />
      </MuiThemeProvider>
    </>
  );
};

export default JointAndHullSearchExpanded;
