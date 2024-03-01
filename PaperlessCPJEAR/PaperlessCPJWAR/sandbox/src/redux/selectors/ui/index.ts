import { RootState } from "../../store";

export const selectSignDrawerState = (state: RootState) => state.signDrawerReducer.open;