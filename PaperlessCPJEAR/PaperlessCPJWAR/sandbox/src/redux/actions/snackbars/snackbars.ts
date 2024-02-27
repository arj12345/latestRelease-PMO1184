import {AlertProps} from "@mui/material";

export enum SnackbarActions {
    OPEN_SNACKBAR = "OPEN_SNACKBAR",
    CLOSE_SNACKBAR = "CLOSE_SNACKBAR"
}

export function openAlertSnackbar(message: string, alertProps: AlertProps) {
    return {
        type: SnackbarActions.OPEN_SNACKBAR,
        message,
        alertProps
    };
}

export function closeAlertSnackbar() {
    return {
        type: SnackbarActions.CLOSE_SNACKBAR,
        message: "",
        alertProps: {}
    };
}