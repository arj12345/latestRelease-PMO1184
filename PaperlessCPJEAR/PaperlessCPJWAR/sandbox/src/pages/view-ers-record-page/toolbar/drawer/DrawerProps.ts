import { ErsDetails } from "../../../../model"

export interface DrawerProps {
    open?: boolean
    ersDetails: ErsDetails
    onClose?: (open: boolean) => {}
}