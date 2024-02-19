import {EditorialDrawerProps} from "./EditorialDrawerProps";
import {Drawer} from "@mui/material";

export function EditorialDrawer(props: EditorialDrawerProps) {

    const {open, onClose} = props

    function handleClose() {
        onClose?.()
    }

    return <Drawer open={open} onClose={handleClose}></Drawer>
}