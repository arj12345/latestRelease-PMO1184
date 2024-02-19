import {ErsDetails} from "../../../../../model";
import {AlertProps} from "@d604/origin-ui";
import {CardComment} from "../../../../../model/general/CardComment";


export interface CommentsCardProps {
    comments?: CardComment[]
    isStructural: boolean
    ersDetails: ErsDetails
    addAlert: (alert: AlertProps) => void
    isCurrentSequence?: boolean
    processType: string
}