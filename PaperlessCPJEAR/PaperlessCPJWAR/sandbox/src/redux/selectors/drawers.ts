import {RootState} from "../store";

export const selectReworkDrawerOpenState = (state: RootState) => state.drawersReducer.reworkDrawerOpen;
export const selectEditorialDrawerOpenState = (state: RootState) => state.drawersReducer.editorialDrawerOpen;
export const selectSelectedRouting = (state: RootState) => state.drawersReducer.selectedRouting;
export const selectReworkRoutings = (state: RootState) => state.drawersReducer.reworkRoutings;