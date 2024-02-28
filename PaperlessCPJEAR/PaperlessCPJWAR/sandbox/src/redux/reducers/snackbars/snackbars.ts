import {AlertProps} from "@mui/material";
import {SnackbarActions} from "../../actions";

interface SnackbarState {
    open: boolean,
    message: string,
    alertProps: AlertProps
}

const defaultState: SnackbarState = {
    open: false,
    message: "",
    alertProps: {}
};

export default function snackbarsReducer(state: SnackbarState = defaultState, action: any) {
    switch (action.type) {
        case SnackbarActions.OPEN_SNACKBAR:
            return {open: true, message: action.message, alertProps: action.alertProps};
        case SnackbarActions.CLOSE_SNACKBAR:
            return {open: false, message: action.message, alertProps: action.alertProps};
        default:
            return state;
    }
}