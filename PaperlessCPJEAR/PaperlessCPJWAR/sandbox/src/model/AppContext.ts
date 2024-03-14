import {AlertProps, PinnedDrawer} from "@d604/origin-ui";
import {Dispatch, SetStateAction} from "react";


export interface IAppContext {
    handleOnStretch: (value: boolean) => void
    isStretched: boolean
    rightDrawerPinned?: PinnedDrawer
    leftDrawerPinned?: PinnedDrawer
    setRightDrawerPinned: Dispatch<SetStateAction<PinnedDrawer | undefined>>
    setLeftDrawerPinned: Dispatch<SetStateAction<PinnedDrawer | undefined>>
    alerts: AlertProps[]
    handleAddAlert: (alert: AlertProps) => void
}