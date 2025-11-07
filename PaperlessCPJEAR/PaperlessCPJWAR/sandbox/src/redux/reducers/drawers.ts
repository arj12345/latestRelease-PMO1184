import {DrawerActions} from "../actions";
import {AccordionRouting} from "../../model/general/AccordionRouting";

const defaultRouting: AccordionRouting = {
    activated: "",
    nextJob: "",
    creationDate: "",
    currentRouting: "",
    displayOrder: 0,
    hull: "",
    processType: "",
    routingType: "",
    signatures: [],
    status: "",
    xrefId: "",
    xrefSeq: ""
};

interface DrawerState {
    reworkDrawerOpen: boolean,
    editorialDrawerOpen: boolean,
    cutChitDrawerOpen: boolean,
    selectedRouting: AccordionRouting,
    reworkRoutings: AccordionRouting[],
    incomingDrawer: string,
    incomingSelectedRouting: AccordionRouting,
    incomingReworkRoutings: AccordionRouting[]
}

const initialState: DrawerState = {
    reworkDrawerOpen: false,
    editorialDrawerOpen: false,
    cutChitDrawerOpen: false,
    selectedRouting: defaultRouting,
    reworkRoutings: [],
    incomingDrawer: "",
    incomingSelectedRouting: defaultRouting,
    incomingReworkRoutings: []
};

export function drawersReducer(state: DrawerState = initialState, action: any) {
    switch(action.type) {
        case DrawerActions.OPEN_REWORK_DRAWER:
            return {
                ...state,
                reworkDrawerOpen: action.isOpen,
                selectedRouting: action.selectedRouting,
                reworkRoutings: action.routings
            };
        case DrawerActions.OPEN_EDITORIAL_DRAWER:
            return {...state, editorialDrawerOpen: action.isOpen, selectedRouting: action.selectedRouting};
        case DrawerActions.CLOSE_REWORK_DRAWER:
            return {...state, reworkDrawerOpen: action.isOpen};
        case DrawerActions.CLOSE_EDITORIAL_DRAWER:
            return {...state, editorialDrawerOpen: action.isOpen};
        case DrawerActions.SET_CUT_CHIT_DRAWER_OPEN:
            return {...state, cutChitDrawerOpen: action.isOpen};
        case DrawerActions.SET_INCOMING_DRAWER:
            return {...state, incomingDrawer: action.incomingDrawer};
        case DrawerActions.SET_INCOMING_SELECTED_ROUTING:
            return {...state, incomingSelectedRouting: action.incomingSelectedRouting};
        case DrawerActions.SET_INCOMING_REWORK_ROUTINGS:
            return {...state, incomingReworkRoutings: action.incomingReworkRoutings};
        default:
            return state;
    }
}