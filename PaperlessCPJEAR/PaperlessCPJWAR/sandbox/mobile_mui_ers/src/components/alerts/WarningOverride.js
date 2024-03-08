import Snackbar from "@material-ui/core/Snackbar";
import { makeStyles } from "@material-ui/core/styles";
import MuiAlert from "@material-ui/lab/Alert";
import React, { useState } from "react";
import Check from "@material-ui/icons/Check";
import { Grid, Typography } from "@material-ui/core";
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import { WARNING } from "./notifier"
import { POLY, P2, P1 } from "../../Constants"
import { allCPJ, polyOrLead } from "../helpers/processTypeCheck"
import Alert from '@material-ui/lab/Alert';
import AlertTitle from '@material-ui/lab/AlertTitle';
import { Divider } from "@material-ui/core/";
import SpecialTransitionDetails from "../sign/specialConditions/SpecialTransitionDetails";
import { XREFContext } from "../contextStore/xref-context";

const showInfoMessages = (messages) => {
    const numberOfMessages = messages && messages.length
    const alertTitle = `INFORMATION (${numberOfMessages})`
    return showMessages(messages, "info", alertTitle)
}

const showSuccessMessages = (messages) => {
    const numberOfMessages = messages && messages.length
    const alertTitle = `SUCCESS (${numberOfMessages})`
    return showMessages(messages, "success", alertTitle)
}

const showErrorMessages = (messages) => {
    const numberOfMessages = messages && messages.length
    const alertTitle = `ERRORS (${numberOfMessages})`
    return showMessages(messages, "error", alertTitle)
}

const showWarningMessages = (messages, ctx) => {

    const numberOfMessages = messages && messages.length
    const alertTitle = `WARNINGS (${numberOfMessages})`
    return showMessages(messages, "warning", alertTitle, ctx)
}

const showMessages = (messages, severityLevel, alertTitle, ctx) => {
    let formatedMessages = []

    formatedMessages.push(<Alert key={alertTitle} severity={severityLevel} style={{ paddingBottom: "0px", paddingTop: "0px" }}><AlertTitle style={{ paddingBottom: "0px", paddingTop: "0px" }}>{alertTitle}</AlertTitle></Alert>)
    // formatedMessages.push(<Divider />)
    messages && messages.map(mess => {
        formatedMessages.push(<Alert key={mess} severity={severityLevel} style={{ paddingBottom: "0px", paddingTop: "0px" }}  action={<SpecialTransitionDetails message={mess} severityLevel={severityLevel} ctx={ctx}/>}>{mess}</Alert>);
    })

    return formatedMessages
}

function formatMessages(messages) {
    let formatedMessages = []
    for (let i = 0; i < messages.length; i++) {
        formatedMessages.push(<Alert  severity="warning">{messages[i]}</Alert>)
    }
    return (
        <>
            {formatedMessages}
        </>
    )
}

const showWarningsAndErrors = (errorMessages, warningMessages, ctx) => {
    return (
        <>
            {showErrorMessages(errorMessages)}
            {showWarningMessages(warningMessages, ctx)}
        </>
    )
}

function removeMessages(warningMessages, errorMessages) {
    while (warningMessages.current.length > 0) {
        warningMessages.current.pop();
    }
    while (errorMessages.current.length > 0) {
        errorMessages.current.pop();
    }
}



export default function WarningOverride({ errorMessages, warningMessages, isSuperuser, superuserStop, setSuperuserStop, openOverride, setOpenOverride, setContinueWithErrors, joint, setDisableButton, processType, setOpenConfirmSign, signatureType, setOpenValidatingIndicator}) {

    const ctx = React.useContext(XREFContext);

    React.useEffect(() => {
        setOpenValidatingIndicator&&setOpenValidatingIndicator(false);
      }, []);

    const handleYes = () => {
        //set a variable that lets the user proceed with sign
        setContinueWithErrors(true)
        removeMessages(warningMessages, errorMessages)
        setSuperuserStop(false)
        if (processType === P2) {
            joint.executeSignValidated()
            setOpenOverride(false)
        }
        else if (polyOrLead(processType) || processType === P1) {
            // we only want to proceed to opening the confirm sign popup on "SAT"/"S" signatures
            if(signatureType === "SAT"){
                setOpenOverride(false)
                setOpenConfirmSign(true)
            }
            else{
                joint.executeSignValidated()
                setOpenOverride(false)
            }
        }
    }

    const handleNo = () => {
        //Return user to sign drawer
        removeMessages(warningMessages, errorMessages)
        setSuperuserStop(false)
        setContinueWithErrors(false)
        setDisableButton(false)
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
        <>
            <Dialog
                open={openOverride}
                onClose={handleNo}
                maxWidth="xl"
            >
                {/* <DialogTitle id="alert-dialog-title">Validation Checks</DialogTitle> */}
                <DialogContent>
                    <DialogContentText component={'span'} id="alert-dialog-description">
                        {showWarningsAndErrors(errorMessages.current, warningMessages.current, ctx)}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {buttonsForUser()}
                </DialogActions>
            </Dialog>
        </>
    );
}

