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
import ERSAlerts from "../alerts/ERSAlerts";
import notify, { ERROR } from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import PrepAndShowTable from "./PrepAndShowTable";
import WebServiceList from "./WebServiceList";
import stopWatch from "./stopWatch";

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

const ActivateTesting = () => {
  const classes = useStyles();

  const [allRecords, setTableMap] = useState([]);
  const [customWebService, setCustomWebService] = useState("");

  const [open, setOpen] = useState(false);

  const [titleOfTable, setTableTitle] = useState("");

  const [loadingAction, setLoadingAction] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const loadWebServiceCall = webServiceURL => {
    //Clear out any loaded old records.
    setTableMap([]);

    const wsURL = "PPLSCPJ/rest/" + webServiceURL;

    axios
      .get(wsURL)
      .then(response => {
        let startTime = Date.now();

        // console.log(response.data);
        setTableMap(response.data.data);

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
        setTableMap([]);
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const handleCustomServiceCall = event => {
    //Event keyCode 13 is for Keyboard ENTER key
    if (event.keyCode === 13) {
      console.log(event.target.id + " action event fired!");

      const userEntryWebService = document.getElementById("userEntryWebService")
        .value;
      loadWebServiceCall(userEntryWebService);
      setTableTitle(userEntryWebService);

      setCustomWebService(userEntryWebService);
    }
  };

  return (
    <>
      <CustomButton text="Activate Testing" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          fullScreen
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            ... Adding Weld Procedure
          </DialogTitle>
          <DialogContent>
            <CircularProgress color="primary" />
          </DialogContent>
        </Dialog>
      ) : (
        <Dialog
          fullScreen
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">Web Services</DialogTitle>
          <DialogContent>
            {/* <Button onClick={handleRouting}>Routing Summary</Button>

            <Button onClick={handleUsefulInfo}>Useful Information</Button> */}

            <TextField
              InputLabelProps={{
                classes: {
                  root: classes.cssLabel,
                  focused: classes.cssFocused
                }
              }}
              InputProps={{
                classes: {
                  root: classes.cssOutlinedInput,
                  focused: classes.cssFocused,
                  notchedOutline: classes.notchedOutline
                }
              }}
              // required
              autoFocus
              variant="outlined"
              margin="dense"
              id="userEntryWebService"
              label="Type in Web Service Call Then Hit Enter!"
              fullWidth
              inputProps={{ maxLength: 200 }}
              onKeyDown={handleCustomServiceCall}
            />

            <WebServiceList
              setTableTitle={setTableTitle}
              setTableMap={setTableMap}
              customWebService={customWebService}
            />

            {/* <TablePage1 allRecords={allRecords} tableTitle={titleOfTable}/>  */}
            {allRecords.length > 0 ? (
              <PrepAndShowTable
                records={allRecords}
                tableTitle={titleOfTable}
              />
            ) : null}
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleClose}
              classes={{ root: classes.buttonColor }}
            >
              Exit Testing
            </Button>
          </DialogActions>
        </Dialog>
      )}

      <ERSAlerts />
    </>
  );
};

export default ActivateTesting;
