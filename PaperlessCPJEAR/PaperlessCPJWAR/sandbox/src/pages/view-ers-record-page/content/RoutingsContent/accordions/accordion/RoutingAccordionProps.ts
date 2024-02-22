import React from "react";
import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {AlertProps} from "@d604/origin-ui";


export interface RoutingAccordionProps {
    routing: AccordionRouting
    index: number
    onEllipseClick: (event: React.MouseEvent<HTMLButtonElement>, routing: AccordionRouting) => void
    onExpand: (index: number, expanded: boolean) => void
    borderRadius: string
    isExpanded: boolean
    addAlert: (alert: AlertProps) => void
}