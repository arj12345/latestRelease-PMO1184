import {AlertDialogProps} from "@d604/origin-ui";

export enum DialogActions {
    SET_ALERT_DIALOG_PROPS = "SET_ALERT_DIALOG_PROPS"
}

export function setAlertDialogProps(alertDialogProps: AlertDialogProps) {
    return {
        type: DialogActions.SET_ALERT_DIALOG_PROPS,
        alertDialogProps
    };
}