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
import { P1, P2, POLY, LEAD, LEADF1, LEADP1, LEADL3, LEADC4, LEADF4, LEADL6, LEADB4 } from "../../Constants"
import { allCPJ, polyOrLead } from "../helpers/processTypeCheck";


//for P1, NAV, MECH, POLY, and LEAD
function getCertificationSignatureStatement(username) {
    return <Typography variant="body1">
        <p>Signatures on this ERS Record are required to be accomplished in accordance with the following statement:</p>
        <p style={{ color: "red", fontStyle: "italic" }}>The person designated to sign for an action verifies, based on personal observations or certified records, and certifies by their signature that the action has been performed in accordance with the specified requirements.</p>
        <p>Your signature on this ERS Record attests to the fact that you have read, understood and complied with this statement. Do you agree?</p>
        <p>Are you {username}?</p>
        <p>Do you want to sign?</p>
    </Typography>
}

//for everything else
function getConfirmUserMessage(username) {
    return <Typography variant="body1">
        <p>Are you {username}?</p>
        <p>Do you want to sign?</p>
    </Typography>
}

function getProcessConfirmationMessage(processType, username) {
    let message = ""

    if (polyOrLead(processType) || processType === P1) {
        message = getCertificationSignatureStatement(username)
    }
    else {
        message = getConfirmUserMessage(username)
    }


    return message
}

export default function ConfirmSignPopUp({ processType, userInfo, openConfirmSign, setOpenConfirmSign, joint, setDisableButton, multipleBadgeCondition, createSignoffPayload, oqeListPL, manuallyEnteredBadgePQS, setOpenValidatingIndicator}) {
    const username = userInfo ? userInfo.givenname + " " + userInfo.surname : ""

    React.useEffect(() => {
        setOpenValidatingIndicator&&setOpenValidatingIndicator(false);
      }, []);
      
    const handleYes = () => {
        if (multipleBadgeCondition) {
            joint.executeSignValidated(multipleBadgeCondition, manuallyEnteredBadgePQS)
        }
        else if (processType !== "Structural") {
            joint.executeSignValidated()
        }
        else {
            createSignoffPayload(oqeListPL)
        }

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
                        {getProcessConfirmationMessage(processType, username)}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {confirmSignButtons()}
                </DialogActions>
            </Dialog>
        </div>
    );
}
