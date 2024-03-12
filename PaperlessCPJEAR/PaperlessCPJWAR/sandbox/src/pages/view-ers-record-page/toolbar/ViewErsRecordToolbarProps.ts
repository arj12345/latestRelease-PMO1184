import {CPJSignaturesState, ErsDetails} from "../../../model";
import {Dispatch, SetStateAction} from "react";
import {AlertProps} from "@d604/origin-ui";


export interface ViewErsRecordToolbarProps {
    ersDetails: ErsDetails
    isCurrentSequence: boolean
    cpjSignaturesState: CPJSignaturesState
    selectedSequence: string
    setSelectedSequence: Dispatch<SetStateAction<string>>
    addAlert: (alert: AlertProps) => void
}