export enum SignDrawerActions {
    SET_SIGN_DRAWER_OPEN = "SET_SIGN_DRAWER_OPEN"
}

export function setSignDrawerOpen(open: boolean) {
    return {
        type: SignDrawerActions.SET_SIGN_DRAWER_OPEN,
        open
    };
}