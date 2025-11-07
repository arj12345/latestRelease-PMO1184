import { DialogActions } from "../../actions";
import {AlertDialogProps} from "@d604/origin-ui";

const defaultState: AlertDialogProps = {
    open: false,
    onClose: () => {}
};

export default function dialogsReducer(state: AlertDialogProps = defaultState, action: any) {
    switch(action.type) {
        case DialogActions.SET_ALERT_DIALOG_PROPS:
            return action.alertDialogProps;
        default:
            return state;
    }
}