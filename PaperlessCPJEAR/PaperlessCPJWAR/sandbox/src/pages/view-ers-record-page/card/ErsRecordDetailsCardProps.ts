import {ErsDetails, ErsInfo} from "../../../model";

export interface ErsRecordDetailsCardProps {
    ersInfoData: ErsInfo
    seq:string | undefined
    isCurrentSequence: boolean
    processType: string
    ersDetails: ErsDetails
}