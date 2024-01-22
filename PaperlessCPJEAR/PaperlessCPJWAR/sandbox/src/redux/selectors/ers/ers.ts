import { RootState } from "../../store";
export const selectErsDetails = (state: RootState, xref: string) => state.ers.ersDetails[xref];