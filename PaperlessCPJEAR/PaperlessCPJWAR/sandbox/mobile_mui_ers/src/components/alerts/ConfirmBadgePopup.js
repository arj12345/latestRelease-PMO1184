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

export default function ConfirmBadgePopUp({openSuperUserBadgeConfirm, setOpenSuperUserBadgeConfirm, listOfBadges, setDisableButton, setOpenOverride, setOpenConfirmSign, errorMessages, warningMessages, multipleBadgeCondition, joint, setManuallyEnteredBadgePQS}) {//{ processType, userInfo, openConfirmSign, setOpenConfirmSign, joint, setDisableButton }) {
    const classes = useStyles();
    const [textFieldValue, setTextFieldValue] = React.useState("");
    //const username = userInfo ? userInfo.givenname + " " + userInfo.surname : ""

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

          setManuallyEnteredBadgePQS(textFieldValue) // for the write back to PQS, we want to use the badge the super user has entered, rather than the super users badge
          if (warningMessages.current.length > 0 || errorMessages.current.length > 0) {
            setOpenOverride(true)
          }
          else {
            setOpenConfirmSign(true)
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