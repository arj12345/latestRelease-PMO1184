import { RootState } from "../../store";

export const selectSignDrawerState = (state: RootState) => state.uiReducer.drawerOpen;

export const selectNumberOfLayers = (state: RootState) => state.uiReducer.layers;