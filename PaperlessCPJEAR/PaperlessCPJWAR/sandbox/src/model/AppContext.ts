import {PinnedDrawer, TableDetailsDrawerPinnedDrawer} from "@d604/origin-ui";
import {Dispatch, SetStateAction} from "react";

export interface IAppContext {
    handleOnStretch: (value: boolean) => void
    isStretched: boolean
    rightDrawerPinned?: PinnedDrawer
    leftDrawerPinned?: PinnedDrawer
    setRightDrawerPinned: Dispatch<SetStateAction<PinnedDrawer | undefined>>
    setLeftDrawerPinned: Dispatch<SetStateAction<PinnedDrawer | undefined>>
}