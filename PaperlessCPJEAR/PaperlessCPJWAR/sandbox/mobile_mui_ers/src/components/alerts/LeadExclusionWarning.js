import { Container, Grid, Typography, Box, Button, DialogContent } from "@material-ui/core";
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import Divider from '@material-ui/core/Divider';
import WarningIcon from "@material-ui/icons/Warning";
import React from "react";
import {LEADP1, ROASSIGN_P1} from "../../Constants";

const leadWarningMessage = (leadExclustionPanelSideData) => {
    return <Typography variant="body1">
        100 percent In Process Visual Inspection (IPVI) is required on side {leadExclustionPanelSideData} of this bay. Contact NQCI and ensure NQCI is present when lead is poured into this bay.
    </Typography>
}

//CGOLDM-1873
export default function LeadExclusionWarning({ userInfo, processType, currentRouting, openLeadWarningDialog, setOpenLeadWarningDialog, bayDesignReqs}) {

    const leadExclustionPanelSideData = bayDesignReqs.leadInstallReq&&bayDesignReqs.leadInstallReq.exclusionInspPanelSide
    // debugger
    //Only activate this dialog warning on ROASSIGN of a Lead P1
    if(!(processType === LEADP1 && currentRouting === ROASSIGN_P1 && leadExclustionPanelSideData)){
        return null;
    }

    // const themeColor = "#FF69B4";  //Hot Pink
    const themeColor = "darkOrange";

    const username = userInfo ? userInfo.givenname + " " + userInfo.surname : ""

    const buttonTitle = `I ${username}, Understand`;

    const handleClose = () => {
        setOpenLeadWarningDialog(false)
    }
    return (
        <div>
            <Dialog
                open={openLeadWarningDialog}
                onClose={handleClose}
                maxWidth="lg"
                disableBackdropClick
            >
                <DialogContent style={{ height: '500px' }}>
                    <Box style={{ justifyContent: "center" }}>
                        <DialogTitle id="alert-dialog-title">
                            <WarningIcon style={{ color: themeColor, fontSize: "4rem", paddingLeft: "45%" }} />
                            <Divider style={{ background: themeColor, height: 2, marginTop: ".5rem", marginBottom: ".5rem"}} />
                            <Typography>
                                <b>WARNING:</b>
                            </Typography>
                            <Divider style={{ background: themeColor, height: 2, marginTop: ".5rem", marginBottom: ".5rem"}} />
                            <Typography>
                                <b>Process: {processType} </b>
                            </Typography>
                            <Divider style={{ background: themeColor, height: 2, marginTop: ".5rem", marginBottom: ".5rem"}} />
                            <Typography>
                                <b>Routing: {currentRouting}  </b>
                            </Typography>
                            <Divider style={{ background: themeColor, height: 2, marginTop: ".5rem", marginBottom: "3rem"}} />
                            {leadWarningMessage(leadExclustionPanelSideData)}
                        </DialogTitle>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} autoFocus style={{ background: "#27ae60" }}>{buttonTitle}</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}
