import {AlertProps, PinnedDrawer} from "@d604/origin-ui";
import {Dispatch, SetStateAction} from "react";


export interface IAppContext {
    handleOnStretch: (value: boolean) => void
    isStretched: boolean
    alerts: AlertProps[]
    handleAddAlert: (alert: AlertProps) => void
}