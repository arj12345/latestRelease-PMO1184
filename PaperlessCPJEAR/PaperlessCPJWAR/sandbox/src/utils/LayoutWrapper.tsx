import React, {createContext, useState} from "react";
import {Outlet} from "react-router-dom";
import {OriginFooterBar, PinnedDrawer, TableDetailsDrawerPinnedDrawer} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {Container, styled, Theme} from "@mui/material";
import {Appbar, helpPopoverProps} from "../components/appbar/Appbar";
import {IAppContext} from "../model/AppContext";
import {StorageKeys} from "../constants/Strings";

export const Main = styled('main', {shouldForwardProp: (prop: string) => !prop.startsWith('$')})<{
    open?: boolean;
    $leftDrawerWidth?: string;
    $rightDrawerWidth?: string;
}>(({theme, open, $leftDrawerWidth, $rightDrawerWidth}) => ({
    flex: '1 1 0%',
    marginBottom: '1.5rem',
    transition: (theme as Theme).transitions.create('margin', {
        easing: (theme as Theme).transitions.easing.sharp,
        duration: (theme as Theme).transitions.duration.leavingScreen,
    }),
    marginLeft: $leftDrawerWidth,
    marginRight: $rightDrawerWidth,

}));

export const AppContext = createContext<IAppContext>({
    handleOnStretch: (value: boolean) => {
    },
    isStretched: Boolean(),
    rightDrawerPinned: undefined,
    leftDrawerPinned: undefined,
    setRightDrawerPinned: () => {
    },
    setLeftDrawerPinned: () => {
    }
});

export default function LayoutWrapper(): JSX.Element {

    const [isStretched, setIsStretched] = useState(localStorage.getItem(StorageKeys.ORIGIN_UI_STRETCH) === 'true')
    const [rightDrawerPinned, setRightDrawerPinned] = useState<TableDetailsDrawerPinnedDrawer | undefined>(JSON.parse(localStorage.getItem(StorageKeys.DETAILS_DRAWER_PINNED) as string))
    const [leftDrawerPinned, setLeftDrawerPinned] = useState<PinnedDrawer | undefined>(JSON.parse(localStorage.getItem(StorageKeys.NAVIGATION_DRAWER_PINNED) as string))

    function handleOnStretch(value: boolean) {
        setIsStretched(value)
        localStorage.setItem(StorageKeys.ORIGIN_UI_STRETCH, String(value));
    }

    const dataContext = {
        handleOnStretch,
        isStretched,
        rightDrawerPinned,
        setRightDrawerPinned,
        leftDrawerPinned,
        setLeftDrawerPinned
    }

    return (
        <div
            id={"app"}
            style={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
            }}>
            <AppContext.Provider value={dataContext}>
                <Appbar
                    isStretched={isStretched}
                    handleOnStretch={handleOnStretch}
                />
                <Main
                    $leftDrawerWidth={leftDrawerPinned?.isPinned ? leftDrawerPinned?.width : undefined}
                    $rightDrawerWidth={rightDrawerPinned?.isPinned ? rightDrawerPinned?.width : undefined}
                >
                    <Container maxWidth={isStretched ? false : 'xl'}>
                        <Outlet/>
                    </Container>
                </Main>
                <OriginFooterBar
                    homePath={ROUTES.HOME}
                    helpPopoverProps={helpPopoverProps}
                />
            </AppContext.Provider>
        </div>
    )
}