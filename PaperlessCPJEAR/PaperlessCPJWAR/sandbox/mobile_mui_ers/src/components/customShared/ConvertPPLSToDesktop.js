import React, { useState } from "react";
import { Typography } from "@material-ui/core";
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import { EBDT_BASE, JFP1, JFP2, INITIAL_CPJ_ROUTING, P2_REFIT, MOBILE_ERS_BASE, CREDS_ERS, CREDS_LOCAL, P1, P2, POLY } from "../../Constants";
import getURLAndPayload from "../helpers/GetURLAndPayload"
import { allLEADTypes, poly, cpjP2, allCPJ} from "../helpers/processTypeCheck";
import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import DesktopWindowsIcon from '@material-ui/icons/DesktopWindows';

function setNextJob(xref, sequence, processType) {
    const axios = require("axios");

    let nextJob = ""
    let cpjStatus = ""

    switch (processType) {
        case P1:
            nextJob = JFP1
            cpjStatus = INITIAL_CPJ_ROUTING
            break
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

function ConvertPPLSToDesktop({ xref, xrefSequence, handleSubmit, processType, ebGatherAllData }) {

    const [open, setOpen] = useState(false);

    console.log("Conver to Dktop")

    const handleClickOpen = () => {
        setOpen(true);
      };


    const handleClose = () => {
        setOpen(false)
    }

    function handleYes() {

        let lastModified = ""
        if (ebGatherAllData.overallData) {
            if (ebGatherAllData.overallData[0]) {
                lastModified = ebGatherAllData.overallData[0].lastModified;
            }
        }

        checkForXrefUpToDate(xref, xrefSequence, processType, lastModified)

        setOpen(false)
    }

    const handleNo = () => {
        setOpen(false)
    }

    async function handleConvertServices(xref, xrefSequence, processType) {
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
        else if (allCPJ(processType)) {
            //P2 does not require a DXC convert service call.  only nextJob dxc call is needed to 
            convertServiceMessage = "Conversion successful"
        }

        if (convertServiceStatus === "Failed") {
            notify(convertServiceMessage, ERROR);
        }
        else {
            const nextJobService = await setNextJob(xref, xrefSequence, processType)
            const pplsDeleteService = await deletePPLSRecords(xref, xrefSequence, processType)
            await handleSubmit(xref)
            notify(convertServiceMessage, SUCCESS);
        }
    }

    const checkForXrefUpToDate = (xref, xrefSequence, processType, lastModified) => {

        const axios = require("axios");
        const url = EBDT_BASE + MOBILE_ERS_BASE + "/isXrefUpToDate";

        const payload = {
            xref: xref,
            lastModified: lastModified
        }

        axios.post(url, payload, CREDS_LOCAL)
            .then(res => {
                console.log("RES FROM XREF UP TO DATE CHECK")
                console.log(res)
                console.log(res.data)
                console.log(res.data.data)

                let isXrefUpToDate = res.data.data

                if (isXrefUpToDate === "Y") {
                    handleConvertServices(xref, xrefSequence, processType)
                }
                else if (isXrefUpToDate === "N") {
                    notify("This xref is not in sync with the database, please refresh your page", ERROR);
                }
            },
                error => {
                    if (error.response.data.message) {
                        notify(error.response.data.message, ERROR);
                    }
                    else {
                        notify(error.toString(), ERROR);
                    }
                }
            );
    }

    const getMessage = (processType) => {

        let message = "?"

        switch (processType) {
            case POLY:
                message = `This will change the Next Job to NONWELD.`
                break
            case P1:
                message = `This will change the Next Job to JFP1 and the CPJ status to NOT ISSUED.`
                break
            case P2:
                message = `This will change the Next Job to JFP2 and the CPJ status to NOT ISSUED.`
                break
        }

        return <DialogContentText id="alert-dialog-description">{message}</DialogContentText>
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
            <DesktopWindowsIcon onClick={handleClickOpen} />
            <Dialog
                open={open}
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