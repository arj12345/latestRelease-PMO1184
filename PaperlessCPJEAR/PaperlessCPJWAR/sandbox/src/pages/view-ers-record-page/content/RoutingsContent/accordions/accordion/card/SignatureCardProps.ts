import {AccordionRoutingSignature} from "../../../../../../../model/general/AccordionRouting";

export interface SignatureCardProps {
    signature: AccordionRoutingSignature
    onExpand: (id: number, expanded: boolean) => void
    isExpanded: boolean
    processType: string
}