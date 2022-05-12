import Snackbar from "@material-ui/core/Snackbar";
import { makeStyles } from "@material-ui/core/styles";
import MuiAlert from "@material-ui/lab/Alert";
import React, { useState } from "react";
import Check from "@material-ui/icons/Check";
import { Typography } from "@material-ui/core";
import { Container, Grid } from "@material-ui/core/";
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import TextField from '@material-ui/core/TextField';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import CustomButton from '../customShared/CustomButton';
import ERSAlerts from './ERSAlerts';
import notify, { ERROR } from './notifier';
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import Toolbar from '@material-ui/core/Toolbar';
import {EBDT_BASE} from "../../Constants";
import axios from "axios";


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
        width: 525
      }
    },
    flexEnd:{
      justifyContent: 'flex-end',
      padding: 0
    },
  }));

export default function ConfirmBadgePopUp({openSuperUserBadgeConfirm, setOpenSuperUserBadgeConfirm, listOfBadges, setDisableButton, setOpenOverride, setOpenConfirmSign, errorMessages, warningMessages, multipleBadgeCondition, joint, setManuallyEnteredBadgePQS, signType, signatures}) {//{ processType, userInfo, openConfirmSign, setOpenConfirmSign, joint, setDisableButton }) {
    const classes = useStyles();
    const [textFieldValue, setTextFieldValue] = React.useState("");
    //const username = userInfo ? userInfo.givenname + " " + userInfo.surname : ""

    const pqsValidation = (badge) => {
      let formattedTechSheet
      let formattedPosition

      if(signatures){ // if we pass in signatures, go back to ROASSIGN routing to get tech sheet
        let goodSig
    
        const goodSignsOnly = signatures.filter(sig => ((sig.signature.signType === "S" || sig.signature.signType === "P") && sig.signature.kicked !== "K"));
    
        // We have to go back and get the procedure/tech sheet from the ROASSIGN routing step oqes
        for(goodSig of goodSignsOnly){
          console.log(goodSig)
          if(goodSig.signature.routingType === "ROASSIGN"){
            if(goodSig.oqesCollection){
              let oqe
              for(oqe of goodSig.oqesCollection){
                if(oqe.name === "PROCEDURE"){
                  if(oqe.value && oqe.value.trim()){
                    const techSheetArray = oqe.value.split(" ");
                    formattedTechSheet = techSheetArray[0];
                  }
                }
                else if(oqe.name === "POSITION"){
                  if(oqe.value && oqe.value.trim()){
                    const leadPosition = oqe.value;
                    formattedPosition = leadPosition.charAt(0);
                  }
                }
              }
            }
          }
        }
      } 

      const payloadPQS = {
        badge: badge,
        leadtrade: "000",
        qualidlist: [
          {
            qualid: formattedTechSheet,
            attribute: "D", //P = Process and D = Procedure
            position: formattedPosition
          }
        ]
      };

      const url = EBDT_BASE + "/rest/cpj/validwa";

      return axios
        .post(url, payloadPQS)
        .then(response => {
          console.log("***** Work Activity PQS Service call check (rest/cpj/validwa) ******")
          console.log(response.data);
          // Will have to take response here and determine if installer is qualified or not
          // if not, add an errorMessage and super user stop
          if(response.data.status.status === "Success"){
            if(response.data.isqualifiedoutput.isqualifiedlist[0].isqualified == false){
              if(leadPosition){
                errorMessages.current.push("Badge " + badge + " is not qualified for procedure " + formattedTechSheet + " with position " + formattedPosition + " in PQS.")
              }
              else{
                errorMessages.current.push("Badge " + badge + " is not qualified for procedure " + formattedTechSheet + " in PQS.")
              }
            }
          }
          else if (response.data.status.status === "Failed"){
            //polyLeadSign.errorMessages.current.push("Error validating badge " + badge + ": " + response.data.status.description);
            if(response.data.status.description === "null: BADGE ID NOT ON DATABASE."){
              errorMessages.current.push("Badge " + badge + " does not exist in PQS.");
            }
            else{
              errorMessages.current.push("There was an error validating against badge " + badge + " in PQS.")
            }
          }
        })
        .catch(e => {
          errorMessages.current.push("There was an error validating against badge " + badge + " in PQS.")
          console.log(e);
        });
    }

    const handleEnter = event => {
        //Event keyCode 13 is for Keyboard ENTER key
        if (event.keyCode === 13) {
            handleValidation();
        }
      };

    const handleValidation = () => {
        //joint.executeSignValidated()
        //setOpenConfirmSign(false)
        console.log("IN VALIDATION")
        console.log(listOfBadges)
        let matchFound = false
        let badge
        for(badge of listOfBadges){
            if(badge == textFieldValue){
                matchFound = true 
                break;
            }
        }
        if(matchFound === false){
          notify("The badge you have entered does not match with any of the badges from the ROASSIGN route step, or the badge you are entering has already been signed for.", ERROR)
        }
        else if(matchFound === true){
          setOpenSuperUserBadgeConfirm(false)

          if(signType === "SAT"){
            setManuallyEnteredBadgePQS(textFieldValue) // for the write back to PQS, we want to use the badge the super user has entered, rather than the super users badge
            pqsValidation(textFieldValue).then(() => { 
              if (warningMessages.current.length > 0 || errorMessages.current.length > 0) {
                setOpenOverride(true)
              }
              else {
                setOpenConfirmSign(true)
              }
            })
          }
          else{
            if (warningMessages.current.length > 0 || errorMessages.current.length > 0) {
              setOpenOverride(true)
            }
            else {
              setOpenConfirmSign(true)
            }
          }
        }
        
    }

    const handleCancel = () => {
        setDisableButton(false)
        setOpenSuperUserBadgeConfirm(false)
    }

    const handleChange = event => {

        const { name, value } = event.target;
    
        setTextFieldValue(value);
    }

    return (
        <div>
        <MuiThemeProvider theme={theme}>
        <Dialog
          open={openSuperUserBadgeConfirm}
          onClose={handleCancel}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Super User Confirm Badge
          </DialogTitle>
          <DialogContent className={classes.root}>
            <DialogContentText id="alert-dialog-description">
                The user signing does not match up with any of the badges entered at the ROASSIGN route step. Please type in the badge you are signing for.
            </DialogContentText>
            <TextField
              autoFocus
              variant="outlined"
              id="BadgeConfirm"
              label="Badge Number"
              inputProps={{ maxLength: 10 }}
              onKeyDown={handleEnter}
              value={textFieldValue}
              onChange={handleChange}
            />
            <Toolbar classes={{root: classes.flexEnd}}>
            <Button
              onClick={handleCancel}
              classes={{ root: classes.buttonColor }}
            >
              Cancel
            </Button>
            
            <CustomButton text="Submit" onClick={handleValidation} />
            </Toolbar>
          </DialogContent>
        </Dialog>
        <ERSAlerts/>
        </MuiThemeProvider>
        </div>
    );
}