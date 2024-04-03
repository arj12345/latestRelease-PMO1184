import {ErsDetails} from "../../../model";


export interface ContentProps {
    ersDetails: ErsDetails,
    selectedSequence?: string,
    isCurrentSequence?: boolean
    processType?: string
    isSequenceLoading?: boolean
}