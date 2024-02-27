import {RootState} from "../../store";

export const selectSnackbarIsOpen = (state: RootState) => state.snackbarsReducer.open;
export const selectSnackbarAlertProps = (state: RootState) => state.snackbarsReducer.alertProps;
export const selectSnackbarAlertMessage = (state: RootState) => state.snackbarsReducer.message;