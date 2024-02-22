import {AccordionRoutingSignature} from "../../../../../../../model/general/AccordionRouting";
import {AlertProps} from "@d604/origin-ui";

export interface SignatureCardProps {
    signature?: AccordionRoutingSignature
    onExpand?: (id: number, expanded: boolean) => void
    isExpanded?: boolean
    addAlert?: (alert: AlertProps) => void
}