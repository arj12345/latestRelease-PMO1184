import Snackbar from "@material-ui/core/Snackbar";
import { makeStyles } from "@material-ui/core/styles";
import MuiAlert from "@material-ui/lab/Alert";
import React, { useState } from "react";
import { INFORMATION, SUCCESS, ERROR } from "./notifier";
import Check from "@material-ui/icons/Check";
import { Typography } from "@material-ui/core";
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';

function formatMessages(messages) {
    let warnings = []
    for (let i = 0; i < messages.length; i++) {
        warnings.push(<Typography variant="body1">{messages[i]}</Typography>)
    }
    return (
        <>
            <Typography variant="h4">
                Invalid Sign
        </Typography>
            {warnings}
            <Typography variant="h5">
                Proceed with Sign?
        </Typography>
        </>
    )
}

export default function WarningOverride({ warningMessages, setWarningMessages, openOverride, setOpenOverride, setContinueWithErrors, joint }) {
    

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

    return (
        <div>
            <Dialog
                open={openOverride}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">{"Input Validation"}</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {formatMessages(warningMessages)}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleNo} color="primary">
                        No
                    </Button>
                    <Button onClick={handleYes} color="primary" autoFocus>
                        Yes
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}
