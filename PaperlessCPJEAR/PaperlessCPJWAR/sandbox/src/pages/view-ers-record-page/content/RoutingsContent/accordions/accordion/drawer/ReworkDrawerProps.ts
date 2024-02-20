import {DrawerProps} from "./DrawerProps";
import {AccordionRouting} from "../../../../../../../model/general/AccordionRouting";

export interface ReworkDrawerProps extends DrawerProps{
    selectedRouting: AccordionRouting,
    routings: AccordionRouting[]
}