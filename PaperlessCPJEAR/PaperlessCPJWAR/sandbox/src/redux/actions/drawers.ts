import {AccordionRouting} from "../../model/general/AccordionRouting";
import {Drawers} from "../../constants/Strings";

export enum DrawerActions {
    OPEN_REWORK_DRAWER = "OPEN_REWORK_DRAWER",
    OPEN_EDITORIAL_DRAWER = "OPEN_EDITORIAL_DRAWER",
    CLOSE_REWORK_DRAWER = "CLOSE_REWORK_DRAWER",
    CLOSE_EDITORIAL_DRAWER = "CLOSE_EDITORIAL_DRAWER",
    SET_CUT_CHIT_DRAWER_OPEN = "SET_CUT_CHIT_DRAWER_OPEN",
    SET_INCOMING_DRAWER = "SET_INCOMING_DRAWER",
    SET_INCOMING_SELECTED_ROUTING = "SET_INCOMING_SELECTED_ROUTING",
    SET_INCOMING_REWORK_ROUTINGS = "SET_INCOMING_REWORK_ROUTINGS"
}

export function openReworkDrawer(selectedRouting: AccordionRouting, routings: AccordionRouting[]) {
    return {
        type: DrawerActions.OPEN_REWORK_DRAWER,
        isOpen: true,
        selectedRouting,
        routings
    };
}

export function openEditorialDrawer(selectedRouting: AccordionRouting) {
    return {
        type: DrawerActions.OPEN_EDITORIAL_DRAWER,
        isOpen: true,
        selectedRouting
    };
}

export function closeReworkDrawer() {
    return {
        type: DrawerActions.CLOSE_REWORK_DRAWER,
        isOpen: false
    };
}

export function closeEditorialDrawer() {
    return {
        type: DrawerActions.CLOSE_EDITORIAL_DRAWER,
        isOpen: false
    };
}

export function setCutChitDrawerOpen(isOpen: boolean) {
    return {
        type: DrawerActions.SET_CUT_CHIT_DRAWER_OPEN,
        isOpen
    };
}

export function setIncomingDrawer(incomingDrawer: Drawers) {
    return {
        type: DrawerActions.SET_INCOMING_DRAWER,
        incomingDrawer
    };
}

export function setIncomingSelectedRouting(incomingSelectedRouting: AccordionRouting) {
    return {
        type: DrawerActions.SET_INCOMING_SELECTED_ROUTING,
        incomingSelectedRouting
    };
}

export function setIncomingReworkRoutings(incomingReworkRoutings: AccordionRouting[]) {
    return {
        type: DrawerActions.SET_INCOMING_REWORK_ROUTINGS,
        incomingReworkRoutings
    };
}