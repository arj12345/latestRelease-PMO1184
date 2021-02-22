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
    let warnings = []
    for (let i = 0; i < messages.length; i++) {
        warnings.push(<Typography variant="body1">{messages[i]}</Typography>)
    }
    return (
        <>
            {warnings}
        </>
    )
}



export default function WarningOverride({ warningOrError, warningMessages, setWarningMessages, isSuperuser, openOverride, setOpenOverride, setContinueWithErrors, joint }) {
    //add something for if an error or a warning


    //add something to check if super user

    const handleClose = () => {
        setOpenOverride(false)
    }

    const handleYes = () => {
        //set a variable that lets the user proceed with sign
        debugger
        setContinueWithErrors(true)
        setWarningMessages([])
        joint.executeSignValidated()
        setOpenOverride(false)
    }

    const handleNo = () => {
        //Return user to sign drawer
        debugger
        setWarningMessages([])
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
        if (isSuperuser || warningOrError === WARNING) {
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
                <DialogTitle id="alert-dialog-title">{warningOrError}</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {formatMessages(warningMessages)}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {buttonsForUser()}
                </DialogActions>
            </Dialog>
        </div>
    );
}
