import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import React from "react";
import GenerateP2PDF from "./GenerateP2PDF";
import { P2, POLY, MOBILE_ERS_BASE, CREDS_LOCAL } from '../../Constants';
import axios from "axios";


export default function ConfirmOpenPDF(
    {
        openPDFDialog,
        setOpenPDFDialog,
        allJSONData,
        allCPJSignatures,
        allCPJRoutingsSummary,
        allSeqERSInfo,
        allSeqWeldProcs
    }) {

    const getAllThicknessSummaryData = () => {
        const url = `${MOBILE_ERS_BASE}/getAllThicknessSummary/${allJSONData.xref}/${allJSONData.sequence}`;

        axios
            .get(url, CREDS_LOCAL)
            .then(response => {
                const res = response.data.data;
                return res;
            })
            .catch(function (error) {
                console.log(error);
            });
    };

    const handleClose = () => {
        setOpenPDFDialog(false)
    }

    const handleYes = () => {

        handleClose()

        if (allJSONData) {
            switch (allJSONData.processType) {
                case P2:
                    GenerateP2PDF(
                        allJSONData.userInfo,
                        allJSONData.ersInfo,
                        allJSONData.ersWeldProcedures,
                        allJSONData.comments,
                        allJSONData.cpjSignatures,
                        allJSONData.ebGatherAllData,
                        allJSONData.drawing,
                        allJSONData.hull,
                        allJSONData.jointNum,
                        allJSONData.rev,
                        allJSONData.sequence,
                        allJSONData.xref,
                        allJSONData.nextJob,
                        allJSONData.extraDetails,
                        allCPJSignatures,
                        allCPJRoutingsSummary,
                        allSeqERSInfo,
                        allSeqWeldProcs
                    );

                    break
                case POLY:
                    debugger
                    const allThicknessSummaryData = getAllThicknessSummaryData()

                    GeneratePolyPDF(
                        allJSONData.userInfo,
                        allJSONData.ersInfo,
                        allJSONData.ersWeldProcedures,
                        allJSONData.comments,
                        allJSONData.cpjSignatures,
                        allJSONData.ebGatherAllData,
                        allJSONData.drawing,
                        allJSONData.hull,
                        allJSONData.jointNum,
                        allJSONData.rev,
                        allJSONData.sequence,
                        allJSONData.xref,
                        allJSONData.nextJob,
                        allJSONData.extraDetails,
                        allCPJSignatures,
                        allCPJRoutingsSummary,
                        allSeqERSInfo,
                        allJSONData.thicknessSummaryData,
                        allJSONData.bayDesignReqs,
                        allJSONData.stopLightStatus
                    )
                    break
                default:

            }

        }



    }

    const handleNo = () => {
        handleClose()
    }

    return (
        <div>
            <Dialog
                open={openPDFDialog}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">PAPERLESS CPJ REPORT</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        Do you wish to open the report in a new window?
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
