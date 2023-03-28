import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import axios from "axios";
import React, { useState } from "react";
import { CREDS_LOCAL, MOBILE_ERS_BASE } from "../../Constants";
import notify, { ERROR } from "../alerts/notifier";
import CustomCPJDropDrown from "../customShared/CustomCPJDropDrown";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import StateTransPDFReport from "./StateTransPDFReport";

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

const StateTransTest = props => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [openPDF, setOpenPDF] = useState(false);

  const [processType, setProcessType] = useState();
  const [routings, setRoutings] = useState();
  const [strP1, setSTRP1] = useState();
  const [strP2, setSTRP2] = useState();

  // React.useEffect(() => {
  //   (async () => {
  //     const routings = await getRoutings();
  //     setRoutings(routings);
  //     const stateTransitionRecords = await getAllStateTransitions("P1", routings)
  //     setStateTrans(stateTransitionRecords)
  //   })();

  //   return () => {
  //   };
  // }, []);

  const handleClickOpen = async () => {

    setOpenPDF(false);

    const routings = await getRoutings();
    setRoutings(routings);
    const strP1 = await getAllStateTransitions("P1", routings)
    const strP2 = await getAllStateTransitions("P2", routings)
    setSTRP1(strP1);
    setSTRP2(strP2);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const getRoutings = async () => {
    const response = await axios.get(`${MOBILE_ERS_BASE}/getRoutings`, CREDS_LOCAL)
    return response;
  };

  const getStateTransitions = async (processType, routing) => {
    const response = await axios.get(`${MOBILE_ERS_BASE}/getStateTransition/${processType}/${routing}`, CREDS_LOCAL)

    return response;
  };

  const getAllStateTransitions = async (processType, routings) => {

    const allStateTransRecords = [];

    const routingRecords = routings && routings.data && routings.data.data;

    const routingsByProcessType = routingRecords.filter(routing => routing.id.processType === processType)

    let counter = 1;

    await routingsByProcessType.map((r, index) => {

      getStateTransitions(processType, r.id.routingType).then((response) => {
        const stateTransRecords = response && response.data && response.data.data;

        if (response.request.statusText === "OK") {

          stateTransRecords.map((strecord, index) => {
            const formattedRecord = [counter, strecord.currentRoutingType, strecord.action, strecord.nextRoutingType, strecord.condition]

            allStateTransRecords.push(formattedRecord);
            counter++
          })
        }
      }).catch((error) => {
        notify(error.toString(), ERROR);
      })
    })
    return allStateTransRecords;

  };

  const handleOpenPDF = async () => {

    const processType = document.getElementById("PROCESS_TYPE").value.toUpperCase()
    setProcessType(processType);

    setOpenPDF(true);
    handleClose();
    // setOpenPDF(false)
  };


  return (
    <>
      <CustomButtonDebugLive text="State Transition Report" toolTipText="State Transition Report" onClick={handleClickOpen} />

      <Dialog
        // fullScreen
        maxWidth="xl"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          State Transition Report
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

              <Grid item>
                <CustomButtonDebugLive text="Generate Report" onClick={() => handleOpenPDF()} />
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

      {openPDF && <StateTransPDFReport routings={routings} strP1={strP1} strP2={strP2} processType={processType} setOpenPDF={setOpenPDF} />}

    </>
  );
};

export default StateTransTest;
