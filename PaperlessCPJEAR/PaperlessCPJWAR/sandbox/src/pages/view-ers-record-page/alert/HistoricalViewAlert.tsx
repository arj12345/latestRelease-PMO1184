import {Alert, AlertTitle, Collapse} from "@mui/material";
import React from "react";
import useStorage from "../../../custom-hooks/useStorage";
import {StorageKeys} from "../../../constants/Strings";
import {HistoricalViewAlertProps} from "./HistoricalViewAlertProps";


export function HistoricalViewAlert(props: HistoricalViewAlertProps) {

    const {open} = props
    const [showHistoricalViewAlert, setShowHistoricalViewAlert] = useStorage(StorageKeys.VIEW_ERS_RECORD_HISTORICAL_VIEW_ALERT, true);

    return <Collapse in={open && showHistoricalViewAlert}>
        <Alert
            onClose={() => setShowHistoricalViewAlert(false)}
            severity="info"
            style={{marginBottom: '1.5rem'}}
        >
            <AlertTitle>Historical View!</AlertTitle>
            You are viewing a previous sequence of this record. Please be aware that interactions will be
            limited.
        </Alert>
    </Collapse>
}