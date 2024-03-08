export function getDrawerVariant(isOpen: boolean, isPinned: boolean, isMobile: boolean) {
    if (isMobile) {
        return "temporary";
    }
    return isOpen && isPinned? "permanent" : "temporary";
}
