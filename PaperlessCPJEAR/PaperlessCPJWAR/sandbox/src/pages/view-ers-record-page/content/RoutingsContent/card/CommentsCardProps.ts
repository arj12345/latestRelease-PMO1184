import {CommentParam} from "../../../../../model/internal/Miscellaneous";
import {ErsDetails} from "../../../../../model";
import {AlertProps} from "@d604/origin-ui";

export interface CommentsCardProps {
    comments?: CommentParam[]
    isStructural: boolean
    ersDetails: ErsDetails
    addAlert: (alert: AlertProps) => void
    isCurrentSequence?: boolean
}