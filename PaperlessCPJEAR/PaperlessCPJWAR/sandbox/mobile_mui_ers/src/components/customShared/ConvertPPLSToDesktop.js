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
import { allLEADTypes, poly, cpjP2} from "../helpers/processTypeCheck";
import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";

function setNextJob(xref, sequence, processType) {
    const axios = require("axios");

    let nextJob = ""
    let cpjStatus = ""

    switch (processType) {
        case P2:
            nextJob = JFP2
            cpjStatus = INITIAL_CPJ_ROUTING
            break
        case POLY:
            nextJob = "NONWELD"
            break
    }

    const urlAndPayload = getURLAndPayload(processType, xref, sequence, cpjStatus, nextJob)
    const url = urlAndPayload.url
    const bodyPayLoad = urlAndPayload.payload

    return axios
        .post(url, bodyPayLoad, CREDS_ERS)
        .then(res => {
            console.log("Set  Next Job to Desktop Results:")
            console.log(res)
        })
        .catch(e => {
            console.log("Error when setting Next Job to Desktop")
            console.log(e);
        });
};

function deletePPLSRecords(xref, sequence, processType) {
    const axios = require("axios");
    const url = EBDT_BASE + MOBILE_ERS_BASE + "/deleteForJFP2/" + xref + "/" + sequence + "/" + processType;

    return axios
        .get(url, CREDS_LOCAL)
        .then(res => {
            console.log("Delete Records Success")
            console.log(res)
        })
        .catch(e => {
            console.log('Error Deleting Records: ' + e)
        });
}

function convertServiceForPoly(xref) {
    const payload = {
        xref: xref,
        revert: true
    };

    return axios.post(`${EBDT_BASE}/rest/shielding/poly/convert`, payload, CREDS_ERS)
}

function convertServiceForLead(xref) {

    const payload = {
        xref: xref,
        revert: true
    };

    return axios.post(`${EBDT_BASE}/rest/shielding/lead/convert`, payload, CREDS_ERS)
}

function ConvertPPLSToDesktop({ xref, xrefSequence, openDialog, closeDialog, handleSubmit, processType }) {

    const handleClose = () => {
        closeDialog()
    }

    async function handleYes() {

        let convertServiceStatus;
        let convertServiceMessage;

        if (allLEADTypes(processType)) {
            const leadConvertService = await convertServiceForLead(xref)
        
            convertServiceStatus = await leadConvertService.data.status.status;
            convertServiceMessage = await leadConvertService.data.status.description;
        }
        else if (poly(processType)) {
            const polyConvertService = await convertServiceForPoly(xref)

            convertServiceStatus = await polyConvertService.data.status.status;
            convertServiceMessage = await polyConvertService.data.status.description;
        }
        else if(cpjP2(processType)){
            //P2 does not require a DXC convert service call.  only nextJob dxc call is needed to 
            convertServiceMessage = "Conversion successful"
        }

        if(convertServiceStatus === "Failed"){
            notify(convertServiceMessage, ERROR);
        }
        else{
            const nextJobService = await setNextJob(xref, xrefSequence, processType)
            const pplsDeleteService = await deletePPLSRecords(xref, xrefSequence, processType)
            await handleSubmit(xref)
            notify(convertServiceMessage, SUCCESS);
        }
        closeDialog()
    }

    const handleNo = () => {
        closeDialog()
    }

    const getMessage = (processType) => {
        switch (processType) {
            case POLY:
                return (
                    <>
                        <DialogContentText id="alert-dialog-description">
                            This will change the Next Job to NONWELD.
                    </DialogContentText>
                    </>
                )
                break
            case P2:
                return (
                    <>
                        <DialogContentText id="alert-dialog-description">
                            This will change the Next Job to JFP2 and the CPJ status to NOT ISSUED.
                </DialogContentText>
                    </>
                )
                break
        }
    }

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
                    {getMessage(processType)}
                </DialogContent>
                <DialogActions>
                    {superuserOverrideButtons()}
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default ConvertPPLSToDesktop