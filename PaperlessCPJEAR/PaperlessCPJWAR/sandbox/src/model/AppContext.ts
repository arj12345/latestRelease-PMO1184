import {PinnedDrawer, TableDetailsDrawerPinnedDrawer} from "@d604/origin-ui";
import {Dispatch, SetStateAction} from "react";

export interface IAppContext {
    handleOnStretch: (value: boolean) => void
    isStretched: boolean
    rightDrawerPinned?: TableDetailsDrawerPinnedDrawer
    leftDrawerPinned?: PinnedDrawer
    setRightDrawerPinned: Dispatch<SetStateAction<TableDetailsDrawerPinnedDrawer | undefined>>
    setLeftDrawerPinned: Dispatch<SetStateAction<PinnedDrawer | undefined>>
}