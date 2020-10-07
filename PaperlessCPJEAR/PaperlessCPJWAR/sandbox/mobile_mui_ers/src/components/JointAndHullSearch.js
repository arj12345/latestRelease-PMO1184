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
import stopWatch from "../components/testing/stopWatch";
import JointHullERSList from "./JointHullERSList";
import { useHistory } from "react-router-dom";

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

const JointAndHullSearch = ({ handleSubmit }) => {
  const classes = useStyles();
  const [jointHullXREFs, setJointHullXREFs] = useState([]);
  const [open, setOpen] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const history = useHistory();

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const loadWebServiceCall = webServiceURL => {
    const xrefsList = [];

    //Clear out any loaded old records.
    // setJointHullXREFs([]);  // Doesn't seem to work for clearing out the array, use below technique instead.
    jointHullXREFs.length = 0;

    const wsURL = "/PPLSCPJ/rest/" + webServiceURL;
    const user = "weblogic";
    const pwd = "welcome1";

    let startTime = Date.now();
    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const testData = response.data.data;

        if (testData.length > 0) {
          testData.map((testRecord, index) => {
            xrefsList.push(testRecord.name);
          });

          setJointHullXREFs([...jointHullXREFs, ...xrefsList]);
        } else {
          setJointHullXREFs(["Search returned zero xrefs."]);
        }

        const alertMessage =
          response.data.message +
          "   " +
          response.data.data.length +
          " Record(s)." +
          " Response Time: " +
          stopWatch(startTime);

        notify(alertMessage);
      })
      .catch(function(error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const openXREFHandleSubmit = xref => {
    handleSubmit(xref);
    handleClose();
    history.push("/Mobile_ERS/?app=ers&form=view&record=" + xref);
  };

  const handleCustomServiceCall = event => {
    //Event keyCode 13 is for Keyboard ENTER key
    if (event.keyCode === 13) {
      handleSearch();
    }
  };

  const handleSearch = () => {
    let joint = document.getElementById("jointEntry").value;
    let hull = document.getElementById("hullEntry").value;

    //Trim any potential fat fingered whitespace chars.
    joint = joint ? joint.trim() : "";
    hull = hull ? hull.trim() : "";

    
    if (joint === "" || hull === "") {
      notify("Joint Number and Hull Number are both required.", ERROR);
      
      //Reset previous XREF list and relay query results back to user.
      setJointHullXREFs(["Search returned zero xrefs."]);
    } else {
      const url = `getInfo/${joint}/${hull}`;
      loadWebServiceCall(url);
    }
  };

  return (
    <>
      <CustomButton text="Joint & Hull Search" onClick={handleClickOpen} />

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

            <JointHullERSList
              jointHullXREFs={jointHullXREFs}
              openXREFHandleSubmit={openXREFHandleSubmit}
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
    </>
  );
};

export default JointAndHullSearch;
