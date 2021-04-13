import React, { useState } from "react";
import { Typography } from "@material-ui/core";
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import { EBDT_BASE, JFP2, INITIAL_CPJ_ROUTING, P2_REFIT, MOBILE_ERS_BASE } from "../../Constants";

const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

const weblogicUser = "weblogic"
const weblogicPassword = "welcome1"




function setNextJobAndCPJStatus(xref, sequence) {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/routing";

    const bodyPayLoad = {
        xref: xref,
        seq: sequence,
        cpj_status: INITIAL_CPJ_ROUTING,
        next_job: JFP2
    };

    return axios
        .post(url, bodyPayLoad, {
            auth: {
                username: SingleSignOnUser,
                password: SingleSignOnPWD
            }
        })
        .then(res => {
            console.log("Set to JFP2 Results:")
            console.log(res)
        })
        .catch(e => {
            console.log("Error when setting to JFP2")
            console.log(e);
        });
};

function deleteCPJRecords(xref, sequence, handleSubmit) {
    const axios = require("axios");
    const url = EBDT_BASE + MOBILE_ERS_BASE + "/deleteForJFP2/" + xref + "/" + sequence;
    //http://ah935529eb:7001/Mobile_ERS/rest/deleteForJFP2/9ZT0W/01 

    /*const bodyPayLoad = {
        xref: xref,
        seq: sequence,
        cpj_status: INITIAL_CPJ_ROUTING,
        next_job: JFP2
    };*/

    //9DT98 stage

    return axios
        .get(url, {
            auth: {
                username: weblogicUser,
                password: weblogicPassword
            }
        })
        .then(res => {
            debugger
            console.log("Success " + res)
            handleSubmit(xref)
        })
        .catch(e => {
            debugger
            console.log('Error Deleting Records: ' + e)
        });
}


//9ZT0Z
export default function SuperUserConvertToJFP2({ xref, xrefSequence, openDialog, closeDialog, handleSubmit }) {
    const handleClose = () => {
        closeDialog()
    }

    const handleYes = () => {
        //set a variable that lets the user proceed with sign
        debugger
        setNextJobAndCPJStatus(xref, xrefSequence)
        deleteCPJRecords(xref, xrefSequence, handleSubmit)
        closeDialog()

    }

    const handleNo = () => {
        //Return user to sign drawer
        debugger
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
                <DialogTitle id="alert-dialog-title">Convert to JFP2</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        This will change the Next Job to JFP2 and the CPJ status to NOT ISSUED.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {superuserOverrideButtons()}
                </DialogActions>
            </Dialog>
        </div>
    );
}