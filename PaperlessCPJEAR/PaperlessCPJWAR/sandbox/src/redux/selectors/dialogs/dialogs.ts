import { RootState } from "../../store";

export const selectAlertDialogProps = (state: RootState) => state.dialogsReducer;