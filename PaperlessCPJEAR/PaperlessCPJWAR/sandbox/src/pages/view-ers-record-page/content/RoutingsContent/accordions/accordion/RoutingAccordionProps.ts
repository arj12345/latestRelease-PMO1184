import React from "react";
import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {ErsDetails} from "../../../../../../model";


export interface RoutingAccordionProps {
    routing: AccordionRouting
    index: number
    onEllipseClick: (event: React.MouseEvent<HTMLButtonElement>, routing: AccordionRouting) => void
    onExpand: (index: number, expanded: boolean) => void
    borderRadius: string
    hideCompleted: boolean
    ersDetails: ErsDetails
}