import Snackbar from "@material-ui/core/Snackbar";
import { makeStyles } from "@material-ui/core/styles";
import MuiAlert from "@material-ui/lab/Alert";
import React, { useState } from "react";
import Check from "@material-ui/icons/Check";
import { Typography } from "@material-ui/core";
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import { WARNING } from "./notifier"



function formatMessages(messages) {
    let formatedMessages = []
    for (let i = 0; i < messages.length; i++) {
        formatedMessages.push(<Typography variant="body1">{messages[i]}</Typography>)
    }
    return (
        <>
            {formatedMessages}
        </>
    )
}

function formatWarningsAndErrors(errorMessages, warningMessages) {
    const getWarningHeader = () => {
        if (warningMessages.length > 0) {
            return <Typography variant="h5">WARNINGS:</Typography>
        }
        else {
            return <></>
        }
    }
    const getErrorHeader = () => {
        if (errorMessages.length > 0) {
            return <Typography variant="h5">ERRORS:</Typography>
        }
        else {
            return <></>
        }
    }


    return (
        <>
            {getErrorHeader()}
            {formatMessages(errorMessages)}
            {getWarningHeader()}
            {formatMessages(warningMessages)}
        </>
    )
}



export default function WarningOverride({ errorMessages, warningMessages, isSuperuser, superuserStop, setSuperuserStop, openOverride, setOpenOverride, setContinueWithErrors, joint }) {
    const handleClose = () => {
        setOpenOverride(false)
    }

    const handleYes = () => {
        //set a variable that lets the user proceed with sign
        debugger
        setContinueWithErrors(true)
        while(warningMessages.current.length>0){
            warningMessages.current.pop();
        }
        while(errorMessages.current.length>0){
            errorMessages.current.pop();
        }
        setSuperuserStop(false)
        joint.executeSignValidated()
        setOpenOverride(false)
    }

    const handleNo = () => {
        //Return user to sign drawer
        debugger
        while(warningMessages.current.length>0){
            warningMessages.current.pop();
        }
        while(errorMessages.current.length>0){
            errorMessages.current.pop();
        }
        setSuperuserStop(false)
        setContinueWithErrors(false)
        setOpenOverride(false)
    }

    // setOpenOverride(true)

    function superuserOverrideButtons() {
        return (
            <>
                <Typography variant="body1">CONTINUE?</Typography>
                <Button onClick={handleNo} color="primary">
                    No
                </Button>
                <Button onClick={handleYes} color="primary" autoFocus>
                    Yes
                </Button>
            </>
        )
    }

    function userAgreeAndClose() {
        return (
            <>
                <Button onClick={handleNo} color="primary">
                    Close
                </Button>

            </>
        )
    }

    function buttonsForUser() {
        if (isSuperuser && !superuserStop) {
            return superuserOverrideButtons()
        }
        else if (errorMessages.current.length === 0) {
            return superuserOverrideButtons()
        }
        else {
            return userAgreeAndClose()
        }
    }

    return (
        <div>
            <Dialog
                open={openOverride}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">Validation Checks</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {formatWarningsAndErrors(errorMessages.current, warningMessages.current)}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {buttonsForUser()}
                </DialogActions>
            </Dialog>
        </div>
    );
}
