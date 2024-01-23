import { RootState } from "../store";

export const selectPreferences = (state: RootState) => state.preferences.prefs;
export const selectSavingPreferences = (state: RootState) => state.preferences.save;