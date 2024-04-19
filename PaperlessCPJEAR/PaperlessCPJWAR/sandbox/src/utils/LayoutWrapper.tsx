import React, {createContext, useContext, useEffect, useState} from "react";
import {Outlet, useLocation} from "react-router-dom";
import {AlertDialogProps, AlertProps, OriginFooterBar, PinnedDrawer, ThemeProviderContext} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {Alert, Container, Snackbar, styled, Theme, useTheme} from "@mui/material";
import {Appbar, helpPopoverProps} from "../components/appbar/Appbar";
import {IAppContext} from "../model/AppContext";
import {DISCARD_CHANGES_MESSAGE, DISCARD_CHANGES_TITLE, Drawers, StorageKeys} from "../constants/Strings";
import {useDispatch, useSelector} from "react-redux";
import {
    selectPreferences,
    selectSnackbarAlertMessage,
    selectSnackbarAlertProps,
    selectSnackbarIsOpen
} from "../redux/selectors";
import {DispatchType, RootState} from "../redux/store";
import {
    closeAlertSnackbar,
    closeEditorialDrawer,
    closeReworkDrawer,
    setAlertDialogProps,
    setCutChitDrawerOpen,
    setIncomingDrawer,
    setSignDrawerOpen,
    updatePreferences
} from "../redux/actions";
import axios from "axios";
import useEffectOnce from "../custom-hooks/useEffectOnce";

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
    },
    alerts: [],
    handleAddAlert: () => {}
});

export default function LayoutWrapper(): JSX.Element {
    const location = useLocation();
    const preferencesResponse = useSelector((state: RootState)=> selectPreferences(state));
    const isStretched = useSelector((state: RootState)=> selectPreferences(state))?.data?.isStretched || false;
    const preferencesMode = useSelector((state:RootState) => selectPreferences(state)?.data?.mode) || 'system';
    const [rightDrawerPinned, setRightDrawerPinned] = useState<PinnedDrawer | undefined>(JSON.parse(localStorage.getItem(StorageKeys.DETAILS_DRAWER_PINNED) as string));
    const [leftDrawerPinned, setLeftDrawerPinned] = useState<PinnedDrawer | undefined>(JSON.parse(localStorage.getItem(StorageKeys.NAVIGATION_DRAWER_PINNED) as string));
    const [alerts, setAlerts] = useState<AlertProps[]>([]);
    const [source] = useState(axios.CancelToken.source());
    const snackbarOpen = useSelector<RootState, boolean>((state: RootState) => selectSnackbarIsOpen(state));
    const alertProps = useSelector<RootState, AlertProps>((state: RootState) => selectSnackbarAlertProps(state));
    const alertMessage = useSelector<RootState, string>((state: RootState) => selectSnackbarAlertMessage(state));
    const theme = useTheme();
    const dispatch: DispatchType = useDispatch();
    const colorMode = useContext(ThemeProviderContext);
    const { mode } = theme.palette;

    useEffectOnce(()=>{
        if(preferencesMode !== mode){
            colorMode.setColorMode(preferencesMode|| 'system');
        }
    });

    useEffect(() => {
        setAlerts([]);
        setRightDrawerPinned(undefined)
        setLeftDrawerPinned(undefined)
        dispatch(setCutChitDrawerOpen(false))
        dispatch(setSignDrawerOpen(false))
        dispatch(closeReworkDrawer())
        dispatch(closeEditorialDrawer())
    }, [location]);

    React.useEffect(()=>{
        if(preferencesResponse && !preferencesResponse?.isFetching){
            if(preferencesMode !== mode){
                dispatch(updatePreferences({cancelTokenSource:source},{
                    mode
                })).catch(Error);
                colorMode.setColorMode(mode);
            }
        }
    },[mode]);

    function handleOnStretch(value: boolean) {
        dispatch(updatePreferences({cancelTokenSource:source},{
            isStretched: value
        }))
    }

    function handleAddAlert(alert: AlertProps) {
        setAlerts((prevAlerts: AlertProps[]) => [...prevAlerts, alert])
    }

    const dataContext = {
        handleOnStretch,
        isStretched,
        rightDrawerPinned,
        setRightDrawerPinned,
        leftDrawerPinned,
        setLeftDrawerPinned,
        alerts,
        handleAddAlert
    };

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
                        <Snackbar
                            open={snackbarOpen}
                            onClose={() => dispatch(closeAlertSnackbar())}
                            autoHideDuration={6000}
                            anchorOrigin={{
                                vertical: "bottom",
                                horizontal: "right"
                            }}
                        >
                            <Alert {...alertProps} onClose={() => dispatch(closeAlertSnackbar())}>
                                {alertMessage}
                            </Alert>
                        </Snackbar>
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