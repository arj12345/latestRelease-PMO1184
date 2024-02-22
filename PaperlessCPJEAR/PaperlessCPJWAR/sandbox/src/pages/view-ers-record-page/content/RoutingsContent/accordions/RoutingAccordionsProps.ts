import {AccordionRouting} from "../../../../../model/general/AccordionRouting";
import {AlertProps} from "@d604/origin-ui";

export interface RoutingAccordionsProps {
    routings?: AccordionRouting[]
    title: string
    addAlert: (alert: AlertProps) => void
}