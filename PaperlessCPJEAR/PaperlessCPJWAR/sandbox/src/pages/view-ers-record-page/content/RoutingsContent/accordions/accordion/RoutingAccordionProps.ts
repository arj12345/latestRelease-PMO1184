import React from "react";
import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";

export interface RoutingAccordionProps {
    routing: AccordionRouting
    index: number
    onEllipseClick: (event: React.MouseEvent<HTMLButtonElement>, routing: AccordionRouting) => void
}