import React, {createContext, useContext, useEffect, useState} from "react";
import {Outlet, useLocation} from "react-router-dom";
import {AlertProps, OriginFooterBar, ThemeProviderContext} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {Alert, Container, Snackbar, styled, Theme, useTheme} from "@mui/material";
import {Appbar, helpPopoverProps} from "../components/appbar/Appbar";
import {IAppContext} from "../model/AppContext";
import {useDispatch, useSelector} from "react-redux";
import {
    selectCutChitDrawerOpenState, selectEditorialDrawerOpenState,
    selectPreferences, selectReworkDrawerOpenState, selectSignDrawerState,
    selectSnackbarAlertMessage,
    selectSnackbarAlertProps,
    selectSnackbarIsOpen
} from "../redux/selectors";
import {DispatchType, RootState} from "../redux/store";
import {
    closeAlertSnackbar,
    closeEditorialDrawer,
    closeReworkDrawer,
    setCutChitDrawerOpen,
    setSignDrawerOpen,
    updatePreferences
} from "../redux/actions";
import axios from "axios";
import useEffectOnce from "../custom-hooks/useEffectOnce";
import {DRAWER_WIDTH} from "@d604/origin-ui/dist/utils/constants";


export const Main = styled('main', {shouldForwardProp: (prop: string) => !prop.startsWith('$')})<{
    open?: boolean;
    $leftDrawerWidth?: string;
    $rightDrawerWidth?: string;
}>(({theme, $rightDrawerWidth}) => ({
    flex: '1 1 0%',
    marginBottom: '1.5rem',
    transition: (theme as Theme).transitions.create('margin', {
        easing: (theme as Theme).transitions.easing.sharp,
        duration: (theme as Theme).transitions.duration.leavingScreen,
    }),
    marginRight: $rightDrawerWidth,
}));

export const AppContext = createContext<IAppContext>({
    handleOnStretch: (value: boolean) => {
    },
    isStretched: Boolean(),
    alerts: [],
    handleAddAlert: () => {
    }
});

export default function LayoutWrapper(): JSX.Element {
    const location = useLocation();
    const cutChitDrawer = useSelector((state: RootState) => selectCutChitDrawerOpenState(state));
    const editorialDrawer = useSelector((state: RootState) => selectEditorialDrawerOpenState(state));
    const signDrawer = useSelector((state: RootState) => selectSignDrawerState(state)) as boolean;
    const reworkDrawer = useSelector((state: RootState) => selectReworkDrawerOpenState(state));
    const preferencesResponse = useSelector((state: RootState) => selectPreferences(state));
    const isStretched = useSelector((state: RootState) => selectPreferences(state))?.data?.isStretched || false;
    const preferencesMode = useSelector((state: RootState) => selectPreferences(state)?.data?.mode) || 'system';
    const [alerts, setAlerts] = useState<AlertProps[]>([]);
    const [source] = useState(axios.CancelToken.source());
    const snackbarOpen = useSelector<RootState, boolean>((state: RootState) => selectSnackbarIsOpen(state));
    const alertProps = useSelector<RootState, AlertProps>((state: RootState) => selectSnackbarAlertProps(state));
    const alertMessage = useSelector<RootState, string>((state: RootState) => selectSnackbarAlertMessage(state));
    const theme = useTheme();
    const dispatch: DispatchType = useDispatch();
    const {setColorMode, setRightDrawerPinned, rightDrawerPinned} = useContext(ThemeProviderContext);
    const {mode} = theme.palette;

    useEffectOnce(() => {
        if (preferencesMode !== mode) {
            setColorMode(preferencesMode || 'system');
        }
    });

    //Makes sure to turn off pinned if drawer closes
    useEffect(() => {
        if(!cutChitDrawer || !editorialDrawer || !reworkDrawer || !signDrawer) {
            setRightDrawerPinned(undefined)
        }
    }, [cutChitDrawer, reworkDrawer, editorialDrawer, signDrawer])

    useEffect(() => {
        setAlerts([]);
        setRightDrawerPinned(undefined)
        dispatch(setCutChitDrawerOpen(false))
        dispatch(setSignDrawerOpen(false))
        dispatch(closeReworkDrawer())
        dispatch(closeEditorialDrawer())
    }, [location]);

    React.useEffect(() => {
        if (preferencesResponse && !preferencesResponse?.isFetching) {
            if (preferencesMode !== mode) {
                dispatch(updatePreferences({cancelTokenSource: source}, {
                    mode
                })).catch(Error);
                setColorMode(mode);
            }
        }
    }, [mode]);

    function handleOnStretch(value: boolean) {
        dispatch(updatePreferences({cancelTokenSource: source}, {
            isStretched: value
        }))
    }

    function handleAddAlert(alert: AlertProps) {
        setAlerts((prevAlerts: AlertProps[]) => [...prevAlerts, alert])
    }

    const dataContext = {
        handleOnStretch,
        isStretched,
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
                    $rightDrawerWidth={rightDrawerPinned?.isPinned ? rightDrawerPinned?.width ?? DRAWER_WIDTH : undefined}
                >
                    <Container maxWidth={isStretched ? false : 'xl'}>
                        <Outlet context={[alerts, setAlerts]}/>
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
                    helpPopoverProps={helpPopoverProps(null)}
                />
            </AppContext.Provider>
        </div>
    )
}