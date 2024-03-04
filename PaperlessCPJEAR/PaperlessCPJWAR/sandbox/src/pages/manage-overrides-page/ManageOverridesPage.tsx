import React, {useCallback, useEffect, useState} from "react";
import {AlertDialogProps, PillTab} from "@d604/origin-ui";
import {useNavigate, useParams} from "react-router-dom";
import {ROUTES} from "../../constants/Urls";
import {PageHeader} from "../../components/header/PageHeader";
import {
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    Labels,
    SEARCH_ERROR_ALERT_MESSAGE,
    SEARCH_ERROR_ALERT_TITLE
} from "../../constants/Strings";
import {Alert, Button, Grid, Snackbar, Tabs, Typography, useMediaQuery, useTheme} from "@mui/material";
import {
    selectErsDetails,
    selectMyInfo,
    selectOverrides,
    selectPermissions,
    selectProcessData
} from "../../redux/selectors";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../redux/store";
import AddIcon from '@mui/icons-material/Add';
import getProcessType from "../../utils/ers";
import {ErsDetails} from "../../model";

import {DisableOverride, GatherAllData, Override} from "../../model/internal/Miscellaneous";
import AddOverridesDialog from "../../components/dialogs/AddOverridesDialog";

import {loadAllErsRelatedData, updateRecentErslist} from "../../redux/actions/super-thunks";
import {disableOverride, getOverrides, setAlertDialogProps} from "../../redux/actions";
import {User} from "../../model";
import {Options} from "../../redux/common";
import axios from "../../utils/axiosInstance";
import {OverridesBlankCanvasState} from "../../svg/OverridesBlankCanvasState";
import {OverrideCard} from "./card/OverrideCard";
import {ManageOverridesSkeleton} from "./skeleton/ManageOverridesSkeleton";

export default function ManageOverridesPage() {

    const dispatch: DispatchType = useDispatch();

    const theme = useTheme();

    const nav = useNavigate();

    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"));

    const {xref = ""} = useParams();

    const userInfoState = useSelector((state: RootState) => selectMyInfo(state));

    const userInfo: User | null = userInfoState?.data;

    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref));

    const ersDetails: ErsDetails | null = ersDetailsState?.data;

    const processType = ersDetails ? getProcessType(ersDetails) : "";

    const sequence = ersDetails ? ersDetails.sequence : "";

    const gatherAllDataState = useSelector((state: RootState) => selectProcessData(state, xref, sequence, processType));

    const gatherAllData: GatherAllData | null = gatherAllDataState?.data;

    const permissionState = useSelector((state: RootState) => selectPermissions(state, processType));

    const permissions = permissionState?.data;

    const overridesState = useSelector((state: RootState) => selectOverrides(state, xref, sequence, processType));

    const overrides: Override[] | null = overridesState?.data;

    const [isOpenAdd, setIsOpenAdd] = useState<boolean>(false);

    const [displayOverrides, setDisplayOverrides] = React.useState(overrides);

    const isLoading = (ersDetailsState?.isFetching || gatherAllDataState?.isFetching || overridesState?.isFetching) || (!ersDetailsState || !gatherAllDataState || !overridesState);


    const [openSnackBar, setOpenSnackBar] = React.useState(false);

    const [snackBarMessage, setSnackBarMessage] = React.useState("");

    const [valuePillTabs, setValuePillTabs] = React.useState('0');

    const cancelTokenSource = axios.CancelToken.source();

    const handleCloseAlertDialog = useCallback(() => {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }, [dispatch]);

    useEffect(() => {
        if (!permissions || permissions?.isSuperUser === "N") {
            nav(ROUTES.HOME);
        }
    }, [nav, permissions]);

    useEffect(() => {
        (async () => {
            if (!ersDetails && xref) {
                try {
                    await dispatch(loadAllErsRelatedData({cancelTokenSource: null}, xref.toUpperCase()));
                    await dispatch(updateRecentErslist({cancelTokenSource: null}, xref.toUpperCase()));

                } catch (error) {
                    const alertDialogProps: AlertDialogProps = {
                        title: SEARCH_ERROR_ALERT_TITLE,
                        message: SEARCH_ERROR_ALERT_MESSAGE,
                        action: "Take me home",
                        onAction: () => nav(ROUTES.HOME),
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error"
                    };
                    dispatch(setAlertDialogProps(alertDialogProps));
                }
            }
        })()
    }, [dispatch, ersDetails, handleCloseAlertDialog, nav, xref]);

    useEffect(() => {
        setDisplayOverrides(overrides)
    }, [overrides]);

    const handleAllClick = () => {
        setDisplayOverrides(overrides)
    };

    const handleActiveClick = () => {
        const activeOverrides = overrides?.filter(override => override.active === "Y");

        if (activeOverrides) {
            setDisplayOverrides(activeOverrides)
        }
    };

    const handleInactiveClick = () => {
        const inactiveOverrides = overrides?.filter(override => override.active === "N");

        if (inactiveOverrides) {
            setDisplayOverrides(inactiveOverrides)
        }
    };

    const handleDisableOverrideService = (item: Override) => {

        const payload: DisableOverride = {
            xrefId: item.id.xrefId,
            xrefSeq: item.id.xrefSeq,
            badge: item.id.badge,
            processType: item.id.processType,
            routingType: item.id.routingType,
            validationType: item.id.validationType,
            disabledUsername: userInfo?.userid || "",
            disabledBadge: userInfo?.badge || ""
        };

        const alertDialogProps: AlertDialogProps = {
            title: DEFAULT_ERROR_ALERT_TITLE,
            message: DEFAULT_ERROR_ALERT_MESSAGE,
            open: true,
            onClose: handleCloseAlertDialog,
            variant: "error"
        };


        const getOptions: Options = {
            cancelTokenSource,
            forceRefresh: true
        };

        dispatch(disableOverride(getOptions, payload, xref)).then((value) => {
            if (value?.success) {
                setSnackBarMessage("Override disabled!");
                setOpenSnackBar(true);
                dispatch(getOverrides(getOptions, xref, sequence, processType)).then((_) => {
                }).catch((_) => {
                    throw Error
                });
            } else {
                dispatch(setAlertDialogProps(alertDialogProps));
            }
        }).catch((_) => {
            dispatch(setAlertDialogProps(alertDialogProps));
        });


    };


    const handleDisableOverride = (item: Override) => {
        // set open to true on disable override dialog
        // set selected override to the one the button was pressed on

        const alertDialogProps: AlertDialogProps = {
            title: 'Disable Override?',
            message: 'You are about to disable this Override. This action can\'t be undone.',
            open: true,
            onClose: handleCloseAlertDialog,
            action: "Cancel",
            secondaryAction: "Disable",
            onAction: handleCloseAlertDialog,
            onSecondaryAction: () => handleDisableOverrideService(item),
            variant: 'warning'
        };

        dispatch(setAlertDialogProps(alertDialogProps));
    };

    const handleSnackBarClose = () => {
        setOpenSnackBar(false)
    };

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValuePillTabs(newValue)
    };

    return (
        <>
            {!isLoading ?
                <>
                    {ersDetails && gatherAllData && processType ?
                        <AddOverridesDialog isOpen={isOpenAdd} setIsOpen={setIsOpenAdd} processType={processType}
                                            gatherAllData={gatherAllData} sequence={sequence}
                                            setOpenSnackBar={setOpenSnackBar} setSnackBarMessage={setSnackBarMessage}/>
                        :
                        null
                    }
                    <PageHeader title={Labels.MANAGE_OVERRIDES_TITLE} toolbar={<Grid item xs={isMobile ? 12 : undefined}
                                                                                     style={{
                                                                                         paddingLeft: isMobile ? '' : '.5rem',
                                                                                         paddingTop: isMobile ? '1.5rem' : ''
                                                                                     }}
                    >
                        <Button
                            style={{width: '100%', paddingLeft: ".5rem"}}
                            onClick={() => setIsOpenAdd(true)}
                            variant={'contained'}>
                            <AddIcon style={{marginRight: ".5rem"}}/> ADD OVERRIDE
                        </Button>
                    </Grid>}/>
                    {overrides && overrides.length > 0 ?
                        <>
                            <Tabs TabIndicatorProps={{
                                style: {display: 'none'}
                            }} value={valuePillTabs} onChange={handleChange}>
                                <PillTab value={"0"} label={`All (${overrides?.length})`}
                                         onClick={handleAllClick}/>
                                <PillTab
                                    value={"1"}
                                    label={`Active (${overrides?.filter(override => override.active === "Y").length})`}
                                    onClick={handleActiveClick}/>
                                <PillTab
                                    value={"2"}
                                    label={`Inactive (${overrides?.filter(override => override.active === "N").length})`}
                                    onClick={handleInactiveClick}/>
                            </Tabs>
                            <Grid container spacing={3}>
                                {displayOverrides?.map((item: Override, i: number) => <OverrideCard
                                    onDisableOverride={handleDisableOverride}
                                    item={item}
                                    index={i}
                                />)}
                            </Grid>
                            <Snackbar
                                anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
                                open={openSnackBar}
                                onClose={handleSnackBarClose}
                                //message={snackBarMessage}
                                autoHideDuration={6000}
                            >
                                <Alert
                                    onClose={handleSnackBarClose}
                                    severity="success"

                                    sx={{width: '100%'}}
                                >
                                    {snackBarMessage}
                                </Alert>
                            </Snackbar>
                        </>
                        :
                        <Grid
                            sx={{marginTop: '20rem'}}
                            item
                            container
                            textAlign={'center'}
                            justifyContent={'center'}
                            alignItems={'center'}
                            direction={'column'}
                        >
                            <Grid item><OverridesBlankCanvasState/></Grid>
                            <Grid item><Typography variant="h5">No Overrides Yet! </Typography></Grid>
                            <Grid item><Typography color={'textSecondary'} variant="subtitle2" sx={{maxWidth: '28rem'}}>There
                                are currently no Overrides for this record. Use the button in the toolbar above to start
                                adding them. </Typography></Grid>

                        </Grid>
                    }
                </>
                :
                <ManageOverridesSkeleton/>}
        </>
    );
}


