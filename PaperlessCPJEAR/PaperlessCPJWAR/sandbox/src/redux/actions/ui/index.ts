export enum SignDrawerActions {
    SET_SIGN_DRAWER_OPEN = "SET_SIGN_DRAWER_OPEN"
}
export const SET_NUMBER_OF_LAYERS = "SET_NUMBER_OF_LAYERS"

export function setSignDrawerOpen(open: boolean) {
    return {
        type: SignDrawerActions.SET_SIGN_DRAWER_OPEN,
        open
    };
}

export function setNumberOfLayers(layers: number) {
    return {
        type: SET_NUMBER_OF_LAYERS,
        layers
    };
}