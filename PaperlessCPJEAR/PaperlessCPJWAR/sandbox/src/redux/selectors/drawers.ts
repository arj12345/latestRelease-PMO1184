import {RootState} from "../store";

export const selectReworkDrawerOpenState = (state: RootState) => state.drawersReducer.reworkDrawerOpen;
export const selectEditorialDrawerOpenState = (state: RootState) => state.drawersReducer.editorialDrawerOpen;
export const selectSelectedRouting = (state: RootState) => state.drawersReducer.selectedRouting;
export const selectReworkRoutings = (state: RootState) => state.drawersReducer.reworkRoutings;
export const selectCutChitDrawerOpenState = (state: RootState) => state.drawersReducer.cutChitDrawerOpen;
export const selectIncomingDrawer = (state: RootState) => state.drawersReducer.incomingDrawer;
export const selectIncomingSelectedRouting = (state: RootState) => state.drawersReducer.incomingSelectedRouting;
export const selectIncomingReworkRoutings = (state: RootState) => state.drawersReducer.incomingReworkRoutings;