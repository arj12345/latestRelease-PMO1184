import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import React from "react";
import GenerateP2PDF from "./GenerateP2PDF";
import GeneratePolyPDF from "./GeneratePolyPDF"
import GenerateLeadPDF from "./GenerateLeadPDF"
import { P2, POLY, LEADF1, LEADP1, LEADL3, LEADC4, LEADF4, LEADL6, LEADB4 } from '../../Constants';


export default function ConfirmOpenPDF(
    {
        openPDFDialog,
        setOpenPDFDialog,
        allJSONData,
        allCPJSignatures,
        allCPJRoutingsSummary,
        allSeqERSInfo,
        allSeqWeldProcs,
        allThicknessSummaryData,
        allSeqBayData,
        allStopLightStatus
    }) {

    const handleClose = () => {
        setOpenPDFDialog(false)
    }

    const handleYes = () => {

        handleClose()
        debugger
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
                        allThicknessSummaryData,
                        allSeqBayData,
                        allStopLightStatus
                    )
                    break
                case (LEADF1):
                case (LEADP1):
                case (LEADL3):
                case (LEADC4):
                case (LEADF4):
                case (LEADB4):
                case (LEADL6):
                    GenerateLeadPDF(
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
                        allSeqBayData
                    );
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
