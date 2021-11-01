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
import { P2, POLY } from "../../Constants"

function getPolyConfirmationMessage() {
    return <Typography variant="body1">
        <p>The person designated to sign for an action verifies, based on personal observations or certified records, and certifies by his signature that the action has been performed in accordance with the specified requirements.</p>
        <p>Missing Second Part of Message</p>
        <p>Missing Third Part of Message</p>
    </Typography>
}

function getProcessConfirmationMessage(processType) {
    let message = ""
    switch (processType) {
        case P2:
            break;

        case POLY:
            message = getPolyConfirmationMessage()
            break
    }
    return message
}

export default function ConfirmSignPopUp({ processType, openConfirmSign, setOpenConfirmSign, joint, setDisableButton }) {

    const handleYes = () => {
        joint.executeSignValidated()
        setOpenConfirmSign(false)
    }

    const handleNo = () => {
        setDisableButton(false)
        setOpenConfirmSign(false)
    }

    function confirmSignButtons() {
        return (
            <>
                <Typography variant="body1">Confirm?</Typography>
                <Button onClick={handleNo} color="primary">
                    No
                </Button>
                <Button onClick={handleYes} color="primary" autoFocus>
                    Yes
                </Button>
            </>
        )
    }

    return (
        <div>
            <Dialog
                open={openConfirmSign}
                onClose={handleNo}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">Confirm Sign</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {getProcessConfirmationMessage(processType)}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {confirmSignButtons()}
                </DialogActions>
            </Dialog>
        </div>
    );
}
