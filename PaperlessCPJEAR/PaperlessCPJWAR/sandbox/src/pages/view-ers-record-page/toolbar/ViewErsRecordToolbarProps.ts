import {ErsDetails} from "../../../model";
import {Dispatch, SetStateAction} from "react";

export interface ViewErsRecordToolbarProps {
    ersDetails: ErsDetails
    isCurrentSequence: boolean
    selectedSequence: string
    setSelectedSequence: Dispatch<SetStateAction<string>>
}