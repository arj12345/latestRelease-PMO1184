import {DrawerActions} from "../actions";
import {AccordionRouting} from "../../model/general/AccordionRouting";

const defaultRouting: AccordionRouting = {
    activated: "",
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
    selectedRouting: AccordionRouting,
    reworkRoutings: AccordionRouting[]
}

const initialState: DrawerState = {
    reworkDrawerOpen: false,
    editorialDrawerOpen: false,
    selectedRouting: defaultRouting,
    reworkRoutings: []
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
            return {...state, reworkDrawerOpen: action.isOpen, selectedRouting: defaultRouting, reworkRoutings: []};
        case DrawerActions.CLOSE_EDITORIAL_DRAWER:
            return {...state, editorialDrawerOpen: action.isOpen, selectedRouting: defaultRouting};
        default:
            return state;
    }
}