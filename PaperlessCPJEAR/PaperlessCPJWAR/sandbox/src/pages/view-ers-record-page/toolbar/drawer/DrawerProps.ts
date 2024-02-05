import { ErsDetails } from "../../../../model"

export interface DrawerProps {
    ersDetails: ErsDetails
    open: boolean
    setIsCutChitDrawerOpen: any
    onClose?: (open: boolean) => {}
}