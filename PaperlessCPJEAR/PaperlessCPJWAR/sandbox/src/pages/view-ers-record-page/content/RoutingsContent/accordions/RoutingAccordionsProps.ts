import {AccordionRouting} from "../../../../../model/general/AccordionRouting";
import {ErsDetails} from "../../../../../model";

export interface RoutingAccordionsProps {
    routings?: AccordionRouting[]
    title: string
    ersDetails: ErsDetails
    loading?: boolean
}