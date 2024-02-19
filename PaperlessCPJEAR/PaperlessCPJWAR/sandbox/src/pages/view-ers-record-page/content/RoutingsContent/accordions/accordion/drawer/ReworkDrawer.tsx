import {ReworkDrawerProps} from "./ReworkDrawerProps";
import {Drawer} from "@mui/material";

export function ReworkDrawer(props: ReworkDrawerProps) {

    const {open, onClose} = props

    function handleClose() {
        onClose?.()
    }

    return <Drawer open={open} onClose={handleClose}></Drawer>
}