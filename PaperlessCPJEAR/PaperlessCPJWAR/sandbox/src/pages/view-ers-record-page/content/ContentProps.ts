import {ErsDetails} from "../../../model";
import {AlertProps} from "@d604/origin-ui";


export interface ContentProps {
    ersDetails: ErsDetails,
    selectedSequence?: string,
    addAlert: (alert: AlertProps) => void
}