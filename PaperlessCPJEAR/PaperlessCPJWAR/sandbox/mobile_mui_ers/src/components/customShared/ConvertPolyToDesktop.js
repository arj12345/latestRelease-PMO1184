import React, { useState } from "react";
import { Typography } from "@material-ui/core";
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import { EBDT_BASE, JFP2, INITIAL_CPJ_ROUTING, P2_REFIT, MOBILE_ERS_BASE, CREDS_ERS, CREDS_LOCAL, P2, POLY } from "../../Constants";
import getURLAndPayload from "../helpers/GetURLAndPayload"

function setNextJob(xref, sequence, processType) {
    const axios = require("axios");

    //Equivalent of JFP2 NEXT_JOB field for a poly record should be NONWELD 
    let nextJob
    if (processType === P2) {
        nextJob = JFP2
    }
    else if (processType === POLY) {
        nextJob = "NONWELD"
    }

    const urlAndPayload = getURLAndPayload(processType, xref, sequence, "", nextJob)
    const url = urlAndPayload.url
    const bodyPayLoad = urlAndPayload.payload

    return axios
        .post(url, bodyPayLoad, CREDS_ERS)
        .then(res => {
            console.log("Set to Desktop Results:")
            console.log(res)
        })
        .catch(e => {
            console.log("Error when setting to Desktop")
            console.log(e);
        });
};

function deleteCPJRecords(xref, sequence, processType, handleSubmit) {
    const axios = require("axios");
    const url = EBDT_BASE + MOBILE_ERS_BASE + "/deleteForJFP2/" + xref + "/" + sequence + "/" + processType;
    //http://ah935529eb:7001/Mobile_ERS/rest/deleteForJFP2/9ZT0W/01 

    /*const bodyPayLoad = {
        xref: xref,
        seq: sequence,
        cpj_status: INITIAL_CPJ_ROUTING,
        next_job: JFP2
    };*/

    //9DT98 stage

    return axios
        .get(url, CREDS_LOCAL)
        .then(res => {
            console.log("Success " + res)
            handleSubmit(xref)
        })
        .catch(e => {
            console.log('Error Deleting Records: ' + e)
        });
}

function convertServiceForPoly(xref, processType) {
    const axios = require("axios");
    const url = EBDT_BASE + "/rest/shielding/poly/convert";

    const payload = {
        xref: xref,
        revert: true
    };


    return axios
        .post(url, payload, CREDS_ERS)
        .then(res => {
            console.log("Success " + res)
            handleSubmit(xref)
        })
        .catch(e => {
            console.log('Error Converting: ' + e)
        });
}


//9ZT0Z
export default function ConvertPolyToDesktop({ xref, xrefSequence, openDialog, closeDialog, handleSubmit, processType }) {
    debugger
    const handleClose = () => {
        closeDialog()
    }

    const handleYes = () => {
        //set a variable that lets the user proceed with sign
        setNextJob(xref, xrefSequence, processType)
        convertServiceForPoly(xref, processType)
        deleteCPJRecords(xref, xrefSequence, processType, handleSubmit)
        closeDialog()
    }

    const handleNo = () => {
        //Return user to sign drawer
        closeDialog()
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

    return (
        <div>
            <Dialog
                open={openDialog}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">Convert to Desktop</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        This will change the Next Job to NONWELD.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {superuserOverrideButtons()}
                </DialogActions>
            </Dialog>
        </div>
    );
}